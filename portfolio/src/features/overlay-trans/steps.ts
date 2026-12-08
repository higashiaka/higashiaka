export type PreviewData =
  | { kind: "audio"; label: string }
  | { kind: "translation" | "captions"; label: string; source: string; translation: string };

const sample = {
  source: "The sun is finally coming up.",
  translation: "드디어 해가 뜨고 있어요.",
};

export const overlaySteps = [
  {
    id: "audio",
    title: "탭 오디오를 PCM으로 분리합니다.",
    description: "Chrome tabCapture로 선택한 탭의 MediaStream을 얻습니다. STT 경로는 16kHz AudioContext에서 리샘플링하고, AudioWorklet에서 채널 평균으로 모노 float32 PCM을 생성합니다.",
    technicalNotes: [
      "1,600샘플(100ms) 단위로 묶고 청크 시퀀스와 종료 시각을 붙여 로컬 C++ 앱의 HTTP 입력으로 전송합니다.",
      "시청 경로는 별도로 버퍼링합니다. 브라우저 입력 세션 중에는 Windows의 miniaudio/WASAPI 루프백 샘플을 버려, 지연 재생음이 다시 STT에 들어가는 것을 막습니다.",
    ],
    preview: { kind: "audio", label: "16kHz · 모노 PCM" },
  },
  {
    id: "translation",
    title: "발화 검출 · STT · 로컬 번역",
    description: "Silero VAD로 PCM에서 발화 구간을 검출하고, whisper.cpp로 원문을 전사합니다. 로컬 번역 모드에서는 llama.cpp에서 GGUF 모델을 실행해 원문을 한국어로 번역합니다.",
    technicalNotes: [
      "실험 모드인 AlignAtt는 1초마다 누적 PCM을 재인식합니다. Whisper cross-attention이 입력 끝 400ms를 참조하는 첫 토큰부터 보류하고, 확정한 접두부 이후 새 텍스트만 번역으로 전달합니다.",
    ],
    preview: { kind: "translation", label: "영어 → 한국어", ...sample },
  },
  {
    id: "captions",
    title: "재생 시각에 자막을 동기화합니다.",
    description: "시청 경로는 MediaRecorder로 탭 스트림을 WebM(VP8·Opus)으로 인코딩하고, Media Source Extensions 버퍼에서 영상과 음성을 함께 지연 재생합니다.",
    technicalNotes: [
      "확장 프로그램은 로컬 HTTP API에서 자막을 받아 세션 ID로 필터링합니다. 재생 중인 프레임의 원본 시각이 발화 종료 시각에 도달하면 오버레이를 표시합니다.",
      `예시 자막 · “${sample.source}” → “${sample.translation}”`,
    ],
    preview: { kind: "captions", label: "자막 오버레이", ...sample },
  },
] as const satisfies readonly {
  id: string;
  title: string;
  description: string;
  technicalNotes: readonly string[];
  preview: PreviewData;
}[];
