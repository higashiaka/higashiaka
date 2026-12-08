export type ProjectScene = {
  id: string;
  title: string;
  description: string;
  technicalNotes?: readonly string[];
  diagram: readonly [string, string, string];
  video?: { src: string; poster: string; caption: string };
};

export type Project = {
  slug: string;
  name: string;
  role?: string;
  url: string;
  liveUrl?: string;
  description: string;
  detail: string;
  stack: readonly string[];
  metrics?: readonly { value: string; label: string; context: string }[];
  scenes?: readonly ProjectScene[];
};

export const projects: readonly Project[] = [
  {
    slug: "overlay-trans",
    name: "Overlay-Trans",
    url: "https://github.com/higashiaka/Overlay-Trans",
    description: "Chrome 방송 탭의 오디오를 기기에서 인식·번역하고, 자막을 영상에 동기화합니다.",
    detail: "선택한 탭의 오디오를 PCM으로 변환하고, 별도 버퍼로 영상과 자막의 시점을 맞춥니다.",
    stack: ["C++", "AudioWorklet", "whisper.cpp", "llama.cpp"],
  },
  {
    slug: "spotchzxk",
    name: "Spotchzxk",
    url: "https://github.com/higashiaka/Spotchzxk",
    description: "실제 출시한 치지직 스트리머 모의 주식 거래소입니다. 가상 원화로 종목을 실시간 매수·매도할 수 있습니다.",
    detail: "치지직 스트리머를 종목으로 삼는 실시간 모의 거래소를 공개 출시했습니다. CPAMM 기반 시장가 체결과 지정가 주문을 제공하고, 시세와 체결 내역을 WebSocket으로 갱신합니다.",
    stack: ["Spring Boot", "React", "STOMP", "MySQL"],
    metrics: [
      { value: "7,534명", label: "피크 DAU", context: "운영 당시 집계" },
      { value: "12,948개", label: "Firebase Auth 계정", context: "익명 계정 포함" },
    ],
    scenes: [
      {
        id: "order",
        title: "주문 접수와 체결",
        description: "가상 원화로 치지직 채널 종목을 매수·매도합니다. 시장가 주문은 CPAMM 풀의 준비금에 따라 체결하고, 지정가 주문은 조건에 맞을 때까지 대기하거나 취소할 수 있습니다.",
        diagram: ["시장가·지정가 주문", "Spring Boot 거래 엔진", "CPAMM 체결"],
      },
      {
        id: "market-feed",
        title: "시세와 체결을 실시간으로",
        description: "STOMP WebSocket으로 가격, 체결, 배당과 접속자 수를 전달합니다. React 화면은 REST 조회 결과를 TanStack Query로 관리해 주문 화면과 포트폴리오를 갱신합니다.",
        diagram: ["거래 이벤트", "STOMP WebSocket", "React 시세 화면"],
      },
      {
        id: "portfolio",
        title: "보유 자산과 손익",
        description: "MySQL에 주문과 보유 자산을 저장하고, 거래 이력을 바탕으로 평균 단가와 실현 손익을 조회할 수 있게 했습니다. 라이브 세션과 보유 수량을 기준으로 배당 내역도 관리합니다.",
        diagram: ["체결·배당 내역", "MySQL", "포트폴리오·실현 손익"],
      },
    ],
  },
  {
    slug: "planet",
    name: "PLANET",
    url: "https://github.com/TeamCAN/planet",
    liveUrl: "https://planet-87l.pages.dev/",
    description: "Snow의 눈덩이 경쟁과 Ember의 전투·증강을 한 브라우저에서 즐기는 3D 멀티플레이 게임입니다.",
    detail: "Team Universe의 4인 프로젝트입니다. 설치 없이 접속해 캐릭터를 설정하고, 같은 행성을 고른 플레이어와 매칭됩니다. React Three Fiber 클라이언트가 입력을 전송하면 Spring Boot 서버가 세션·전투·성장을 판정하고, Socket.IO로 결과와 상태 스냅샷을 전달합니다. Firebase Auth는 인증, Firestore는 사용자 설정, Realtime Database는 세션·서버 상태에 사용합니다.",
    scenes: [
      {
        id: "game-modes",
        title: "Snow · 눈덩이 성장과 순위 경쟁",
        description: "Snow에서는 눈을 모아 몸집을 키우고 대시로 상대를 공격합니다. 저는 원격 플레이어의 눈덩이 반경을 동기화하고, 점수와 순위를 실시간으로 표시하는 순위표를 구현했습니다.",
        technicalNotes: [
          "원격 위치는 기존 플레이어 상태에서 가져오고 눈덩이 반경만 따로 보내, 같은 위치 데이터를 중복 전송하지 않도록 했습니다.",
        ],
        diagram: ["눈덩이 반경", "원격 플레이어 상태", "점수 · 순위표"],
        video: planetClips.snow,
      },
      {
        id: "sessions",
        title: "전용 서버와 행성별 매칭",
        description: "멀티플레이 세션을 전용 서버로 이전하고, Firebase Realtime Database에 세션 메타데이터와 참가 상태를 저장했습니다. 행성별 매칭을 분리해 선택한 행성의 세션에 입장한 후 착륙하도록 수정했습니다.",
        diagram: ["클라이언트 입장 요청", "Spring Boot 세션", "Firebase RTDB"],
      },
      {
        id: "authority",
        title: "Ember의 서버 판정과 성장",
        description: "Ember의 NPC와 아이템 상태를 전용 서버에서 관리하도록 이전하고, 경험치·레벨업·스킬 선택 흐름을 추가했습니다. 플레이어 스폰 좌표는 행성 전체에서 뽑고, 지형 콜라이더와 겹치는 지점은 제외했습니다.",
        diagram: ["NPC·아이템 상태", "전용 서버 판정", "Socket.IO 스냅샷"],
        video: planetClips.ember,
      },
      {
        id: "controls",
        title: "캐릭터 편집과 모바일 조작",
        description: "입장 화면에 프리셋과 모션 미리보기를 제공하는 캐릭터 편집기를 추가하고 외형 설정을 저장했습니다. 모바일에서는 터치 조작과 반응형 HUD를 구현하고 점멸·방어막 버튼 배치를 저장하도록 했습니다.",
        diagram: ["캐릭터 외형", "프리셋·모션 미리보기", "터치 HUD 설정"],
        video: planetClips.entry,
      },
    ],
    stack: ["TypeScript", "React Three Fiber", "Three.js", "Rapier", "Java 21", "Spring Boot", "Socket.IO", "Firebase"],
  },
  {
    slug: "phoneshim",
    name: "폰쉼",
    role: "팀장",
    url: "https://github.com/umc-phoneshim/PhoneShim-Backend",
    description: "공부에 집중하고 스마트폰 사용을 줄일 수 있도록 돕는 서비스입니다.",
    detail: "Android 앱의 사용 기록, 목표 설정, 주의 앱 관리와 리마인더를 지원하는 백엔드입니다.",
    scenes: [
      {
        id: "reminders",
        title: "주의 앱과 리마인더 API",
        description: "Express·Prisma로 주의 앱과 리마인더 CRUD를 구현했습니다. JWT 사용자 기준으로 데이터 접근을 제한하고, 리마인더 시간대 중복과 차단 대상 앱의 소유권을 검증했습니다.",
        diagram: ["Android 요청", "Express · JWT", "Prisma · PostgreSQL"],
      },
      {
        id: "sync",
        title: "사용자별 리마인더 동기화",
        description: "리마인더 생성·수정·삭제 시 Android의 ‘오늘 할 일’ 목록 재조회를 알리는 Socket.IO 이벤트를 구현했습니다. JWT 연결 인증을 추가하고 인증 모드에서 이벤트를 사용자별 room으로 라우팅했습니다.",
        diagram: ["리마인더 변경", "Socket.IO 사용자 room", "오늘 할 일 재조회"],
      },
      {
        id: "google-login",
        title: "Google ID 토큰 검증",
        description: "Android 로그인 계약에 맞춰 Google ID 토큰의 서명과 audience를 서버에서 검증하도록 변경했습니다.",
        diagram: ["Google ID 토큰", "서명·audience 검증", "로그인 응답"],
      },
    ],
    stack: ["TypeScript", "Express", "PostgreSQL", "Prisma", "Socket.IO"],
  },
] as const;
import { planetClips } from "./planet-clips";
