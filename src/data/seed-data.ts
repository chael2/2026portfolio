/**
 * 초기 데이터 (기존 HTML 포트폴리오에서 옮겨온 내용)
 *
 * - `npm run seed` 실행 시 이 내용이 MongoDB에 upsert 됩니다.
 * - MONGODB_URI가 없을 때(로컬에서 DB 없이 실행할 때)는 화면이 이 데이터로 대신 그려집니다.
 * - 개인정보(학번, 전화번호, 개인 이메일 등)는 넣지 않습니다.
 */

export type ProjectCategory = "web" | "security" | "hardware" | "study";
export type ProjectKind = "personal" | "team" | "assignment";

export type ProjectSeed = {
  slug: string;
  title: string;
  badge?: string;
  summary: string;
  category: ProjectCategory;
  kind: ProjectKind;
  stack: string[];
  icon: string;
  period?: string; // 예: "2026.09 – 2026.12"
  role?: string; // 본인 역할 한 줄
  contributions?: string[]; // 본인이 직접 한 일
  troubleshooting?: { problem: string; cause: string; solution: string; learned?: string }[];
  githubUrl?: string;
  deployUrl?: string;
  highlights?: string[];
  limitations?: string; // 상세 페이지 하단에 표시하는 한계 한 줄
  isCurrentCourse?: boolean;
  isTeamFeature?: boolean;
  featured?: boolean; // 프로젝트 페이지 '대표 프로젝트' 섹션에 표시
  inProgress?: boolean; // 아직 개발 중인 프로젝트 (화면에 '개발 중' 표시)
  showOnGithub?: boolean;
  order: number;
};

export const profileSeed = {
  key: "main",
  name: "함유진",
  handle: "chael2",
  headline: "Information Security Student",
  intro: "취약점 분석과 악성코드 분석에 관심이 많은 정보보호학 전공생입니다.",
  tagline: "취약점과 악성코드를 공부하는 정보보호학과 함유진입니다.",
  about:
    "취약점이 생기는 원리와 악성코드의 동작 방식에 관심이 많습니다. 직접 재현하고 분석한 내용을 코드와 글로 정리합니다.",
  typingWords: ["Vulnerability Analysis", "Malware Analysis", "Secure Coding"],
  fields: [
    { label: "취약점 분석", icon: "bug" },
    { label: "악성코드 분석", icon: "shield" },
    { label: "시스템 보안 (Linux)", icon: "linux" },
    { label: "시큐어 코딩", icon: "code" },
  ],
  // 프로필 사진: public/ 폴더에 넣은 파일 경로 (예: "/profile.jpg"). 비우면 이름 첫 글자가 표시됩니다.
  photo: "/profile.jpg",
  certifications: [{ name: "네트워크관리사 2급" }, { name: "2종 보통 운전면허" }] as {
    name: string;
    issuer?: string; // 발급 기관 (선택)
    date?: string; // 취득일, 예: "2026.05" (선택)
  }[],
  links: {
    github: "https://github.com/chael2",
    blog: "https://chael2.tistory.com/",
    email: "oneul275@gmail.com",
  },
  blogTitle: "기술 블로그",
  blogDescription: "보안과 Linux를 공부하며 정리한 기록입니다.",
};

export const skillsSeed = [
  { name: "HTML5", group: "language", icon: "html", color: "#e34f26", note: "마크업", order: 0 },
  { name: "CSS3", group: "language", icon: "css", color: "#264de4", note: "스타일링", order: 1 },
  { name: "JavaScript", group: "language", icon: "js", color: "#f7df1e", note: "DOM 제어", order: 2 },
  { name: "Python", group: "language", icon: "python", color: "#3776ab", note: "분석 스크립트", order: 3 },
  { name: "Java", group: "language", icon: "java", color: "#e76f00", note: "객체지향 기초", order: 4 },
  { name: "C / C++", group: "language", icon: "c", color: "#a8b5c0", note: "메모리 구조 이해", order: 5 },
  { name: "Next.js", group: "framework", icon: "next", color: "#f3f0ff", note: "웹 개발", order: 6 },
  { name: "MongoDB", group: "framework", icon: "mongo", color: "#10b981", note: "데이터 저장", order: 7 },
  { name: "Linux", group: "tool", icon: "linux", color: "#f3f0ff", note: "시스템 명령어", order: 8 },
  { name: "MySQL", group: "tool", icon: "db", color: "#4479a1", note: "SQL 기초", order: 9 },
  { name: "Git / GitHub", group: "tool", icon: "github", color: "#f3f0ff", note: "버전 관리", order: 10 },
  { name: "Kali Linux", group: "tool", icon: "shield", color: "#d946ef", note: "보안 실습 환경", order: 11 },
  { name: "VMware", group: "tool", icon: "server", color: "#06b6d4", note: "가상 실습 환경", order: 12 },
];

export const projectsSeed: ProjectSeed[] = [
  {
    slug: "secureguard",
    title: "SecureGuard",
    badge: "웹서버보안프로그래밍 · Team 넥스트레벨",
    summary:
      "OWASP Top 10:2025를 직접 공격하고 방어해 보는 워게임. 13개 미션 모두 입력값을 실제로 실행해 판정합니다(실제 엔진 8개, 모델링 5개).",
    category: "security",
    kind: "team",
    stack: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "Mongoose", "Auth.js", "sql.js (SQLite)", "mingo", "Vercel", "Render"],
    icon: "shield",
    period: "2026.10 – 2026.12",
    role: "팀장 · 정기 회의 운영, 회의록·진척사항 보고서 작성, 기말 단계 코드 구현, 저장소·배포 관리",
    contributions: [
      "중간 버전을 워게임 구조(미션, FLAG, 힌트, 점수, 리포트)로 개편하고, 5단계 학습 흐름과 UI 재설계 적용",
      "미션을 DB 기반으로 옮기고 사용자별 무작위 FLAG 설계·구현",
      "13개 미션을 입력 실행형 샌드박스로 전환 (SQL은 sql.js, NoSQL은 mingo, XSS는 격리 iframe, 해시 대입, HMAC, 동시 요청 경쟁 상태 등)",
      "방어 참여 기능(대책 선택, 코드 직접 수정, 3종 검증)과 점수 보너스·칭호 구현",
      "요청 제한 카운터를 MongoDB TTL로 서버 간 공유, 로그인 제한(IP+계정 10분 8회, IP 10분 60회)",
      "존재하지 않는 계정도 같은 응답 시간(더미 bcrypt), 이름 마스킹, 오류 로그, /api/health, 보안 헤더, 취약 의존성 0건",
      "인젝션 payload 19종을 실제 API에 보내 모두 거절 확인, SQL 샌드박스 탈출 10종 차단 확인, 단위 테스트 106개 + e2e 15개 통과",
      "중간 보고서·발표 자료 점검, 팀원 코드 병합과 배포 관리",
    ],
    troubleshooting: [
      {
        problem: "FLAG가 클라이언트에 노출될 위험",
        cause: "미션 정답을 화면 코드에 두면 브라우저에서 번들을 열어 FLAG를 바로 찾을 수 있음",
        solution: "미션과 FLAG를 DB로 옮겨 코드에 정답이 없게 하고, 사용자별 무작위 FLAG를 서버에서 검증",
        learned: "정답은 서버에만 두고, 클라이언트에는 결과만 보내야 함",
      },
      {
        problem: "게스트 사용자의 점수 조작 위험",
        cause: "게스트 진도는 브라우저에 저장되므로 점수 값을 직접 고칠 수 있음",
        solution: "게스트 점수를 서명된 쿠키 기반으로 서버에서 계산",
      },
      {
        problem: "중복 제출과 동시 요청으로 점수가 꼬일 위험",
        cause: "같은 FLAG를 여러 번 또는 동시에 제출하면 점수가 중복 반영될 수 있음",
        solution: "MongoDB 원자적 업데이트로 미션별 최고 점수만 반영",
      },
      {
        problem: "요청 제한이 서버리스 인스턴스마다 따로 세지는 문제",
        cause: "메모리 카운터는 인스턴스 사이에 공유되지 않아 요청을 나눠 보내면 우회 가능",
        solution: "MongoDB TTL 컬렉션에 카운터를 두고 메모리 카운터와 함께 사용. 클라이언트 IP는 Vercel 헤더 기준으로 판정해 헤더 위조를 막음",
        learned: "서버리스에서는 메모리 상태가 공유되지 않는다는 전제로 설계해야 함",
      },
      {
        problem: "공격 입력을 실제로 실행할 때 서버·DB가 위험해지는 문제",
        cause: "학습자의 SQL·코드 입력을 그대로 실행하는 구조",
        solution: "일회용 가짜 데이터가 든 메모리 SQLite에서만 실행, 위험 함수 차단, 큰 쿼리 제한, 실제 DB와 분리. 인젝션 19종·샌드박스 탈출 10종으로 검증",
        learned: "실제 실행형 실습은 실행 환경을 격리하고, 막았는지 공격으로 직접 확인해야 함",
      },
    ],
    githubUrl: "https://github.com/chael2/SecureGuard",
    deployUrl: "https://secure-guard-sigma.vercel.app/",
    highlights: [
      "13개 미션: 미션 데이터는 MongoDB에 저장, 관리자 페이지에서 수정",
      "사용자별 무작위 FLAG(SG{접두어_16자리 hex}), 서버에서 제출 검증",
      "샌드박스 실행: 실제 엔진 8개(접근 제어, 인젝션, NoSQL, XSS, 설계, 인증, 무결성, 예외 처리), 모델링 판정 5개(CSRF, 설정, 공급망, 암호, 로깅)",
      "참여형 방어: 대책 선택과 코드 직접 수정(4개 미션), 내 공격·변형 공격·정상 요청 3종 검증",
      "점수: 방어 보너스(+10, 코드 수정 +15), 힌트 미사용 +10%, 최대 2299점, 랭킹·칭호",
      "Render 별도 실습 서버 3종(SQL, XSS, CSRF 2서버). 점수·FLAG는 이 서버에 의존하지 않음",
    ],
    limitations:
      "5개 미션은 모델링 판정이고, FLAG는 사용자별이지만 시나리오 데이터는 모두 같습니다. Render 무료 서버는 잠들면 첫 접속이 느립니다. 다음 과제: 계정 삭제, 이메일 인증.",
    featured: true,
    isCurrentCourse: true,
    isTeamFeature: true,
    showOnGithub: true,
    order: 0,
  },
  {
    slug: "psoc",
    title: "PSOC (Personal Security Operations Center)",
    badge: "Personal · 개발 중",
    summary:
      "Suricata가 만든 탐지 기록을 정규화해 호스트별로 묶고 위협 정보와 대조해, 판단 근거까지 보여 주는 개인 SOC. 합성 트래픽으로 \"탐지 → 정규화 → 상관 분석 → 화면\"이 끝까지 동작하는 MVP를 구현했습니다.",
    category: "security",
    kind: "personal",
    stack: ["Python 3.12", "FastAPI", "Pydantic", "SQLite", "Suricata 8", "scapy", "Jinja2", "Docker Compose", "pytest", "ruff"],
    icon: "server",
    period: "2026.11 – 진행 중",
    role: "1인 개인 프로젝트 · 설계, 구현, 테스트, 문서화",
    contributions: [
      "이전 Suricata 프로젝트를 분석해 재사용할 부분과 새로 만들 부분을 정리하고, MVP 범위와 데이터 흐름을 설계(ADR 작성)",
      "합성 pcap 생성기 작성: 예약 주소(RFC 1918·5737·2606)만 사용, 같은 입력에서 같은 pcap이 재현됨(sha256 일치 확인)",
      "Suricata 8 오프라인 분석 환경과 탐지 룰 2개 작성",
      "eve.json의 alert·dns·http를 공통 형식으로 정규화해 SQLite에 저장 (잘못된 줄 건너뜀, 중복 저장 방지)",
      "같은 출발지·시간 창 상관 분석과 위협 정보 대조 구현 (실행 결과: 이벤트 15건 중 인시던트 2건, 정상 호스트는 제외)",
      "읽기 전용 웹 화면(FastAPI)과 터미널 리포트 구현",
      "컨테이너 개발 환경 구성, 단위 테스트 69개 작성, 새로 받은 저장소에서 데모 재현 확인",
    ],
    troubleshooting: [
      {
        problem: "비 root로 실행하자 Suricata 알림 우선순위가 기본값으로 떨어짐",
        cause: "이미지 안의 classification.config를 UID 1000이 읽지 못해 classtype을 인식하지 못함",
        solution: "필요한 최소 설정 파일을 저장소에 포함하고 설정 경로를 그쪽으로 지정, 알림 심각도가 high로 나오는 것을 확인",
        learned: "권한을 줄이면 설정 파일 접근 같은 숨은 의존성이 드러나므로, 로그의 Warning을 그냥 넘기면 안 됨",
      },
      {
        problem: "DNS 응답이 엉뚱한 호스트의 활동으로 묶일 위험",
        cause: "실제 eve.json을 보니 DNS 응답은 출발지가 리졸버이고 질의한 호스트는 목적지임",
        solution: "질의한 호스트를 client_ip로 따로 계산해 저장하고 상관 분석의 기준으로 사용, 테스트로 고정",
        learned: "가정하지 말고 실제 출력 형식을 먼저 확인해야 함",
      },
      {
        problem: "공격자가 조작할 수 있는 값이 화면과 터미널에 그대로 출력될 위험",
        cause: "URL, User-Agent, 도메인 이름 같은 이벤트 필드는 공격자가 정하는 값",
        solution: "템플릿 자동 이스케이프, 엄격한 CSP, 터미널 출력 시 제어 문자 제거, XSS 이스케이프 테스트 추가",
        learned: "보안 도구의 출력도 신뢰할 수 없는 입력의 출력 경로로 봐야 함",
      },
      {
        problem: "데모 스크립트가 끝난 직후 브라우저로 접속하면 연결 실패",
        cause: "스크립트가 웹 컨테이너를 띄우고 바로 종료해서 서버가 준비되기 전에 끝남",
        solution: "컨테이너에 healthcheck를 추가하고 up -d --wait로 준비될 때까지 대기, 종료 직후 접속해 200 응답 확인",
        learned: "새로 받은 환경에서 처음부터 실행해 봐야 이런 타이밍 문제가 드러남",
      },
    ],
    githubUrl: "https://github.com/chael2/PSOC",
    highlights: [
      "합성 pcap → Suricata 오프라인 탐지 → 정규화 → SQLite → 상관 분석 → 웹 화면이 scripts/demo.sh 한 줄로 동작",
      "같은 출발지 IP·시간 창으로 이벤트를 묶고 위협 정보(IP·도메인 CSV)와 대조해 인시던트 생성, 심각도 산정 근거를 함께 저장",
      "관찰한 이벤트와 추론 결과를 분리하고, 모든 이벤트에 원본 eve.json 줄 참조(raw_ref)를 보존",
      "읽기 전용 웹 화면: GET만 허용, DB 읽기 전용, Host 검증, CSP, 127.0.0.1 전용(포트 게시를 compose 정책 테스트로 강제)",
      "컨테이너 격리 실행(비 root, 권한 제거, 분석·테스트는 네트워크 없음), 의존성 해시 고정, 이미지 다이제스트 고정",
    ],
    limitations:
      "데모 트래픽은 직접 만든 합성 데이터이고 탐지 룰은 2개뿐이라, 정답을 알고 푸는 시연입니다. 인증·감사 로그가 없어 127.0.0.1에서만 열리고, 파일 일괄 처리라 실시간 수집이 아닙니다. 상관 분석은 출발지 IP와 시간 창만 쓰며, 위협 정보는 로컬 CSV만 사용합니다. 의존성 취약점 점검(pip-audit)은 아직 하지 않았습니다. 다음 과제: 인증·감사 로그, PostgreSQL 전환, 실시간 수집, 공개 룰셋 적용. 현재 상태: MVP 동작 확인, 이후 단계(인증·감사·PostgreSQL)는 계획.",
    featured: true,
    inProgress: true,
    order: 1,
  },
  {
    slug: "webserver-assignments",
    title: "웹서버프로그래밍 실습",
    badge: "웹서버프로그래밍 · Personal",
    summary: "Next.js와 MongoDB로 회원가입·로그인, 공지사항 CRUD를 구현한 강의 실습.",
    category: "web",
    kind: "assignment",
    stack: ["Next.js", "MongoDB", "NextAuth"],
    icon: "next",
    githubUrl: "https://github.com/chael2/assignments-92410988",
    deployUrl: "https://assignments-92410988.vercel.app/",
    isCurrentCourse: true,
    showOnGithub: true,
    order: 2,
  },
  {
    slug: "portfolio-2026",
    title: "Chael2's Portfolio (2026)",
    badge: "Portfolio · 현재 사이트",
    summary: "지금 보고 있는 포트폴리오 사이트. Next.js와 MongoDB로 만들었습니다.",
    category: "web",
    kind: "personal",
    stack: ["Next.js", "MongoDB", "Tailwind CSS", "Vercel"],
    icon: "next",
    githubUrl: "https://github.com/chael2/2026portfolio",
    deployUrl: "https://2026portfolio-silk.vercel.app/",
    showOnGithub: true,
    order: 3,
  },
  {
    slug: "portfolio-nextjs",
    title: "Chael2's Portfolio (중간, Next.js)",
    badge: "웹서버프로그래밍 · 중간",
    summary: "Next.js와 MongoDB로 다시 만든 중간 과제 포트폴리오 (현재 사이트의 이전 버전).",
    category: "web",
    kind: "assignment",
    stack: ["Next.js", "MongoDB", "Tailwind CSS", "Vercel"],
    icon: "next",
    githubUrl: "https://github.com/chael2/webserver-mid-portfolio",
    deployUrl: "https://webserver-mid-portfolio.vercel.app/",
    showOnGithub: true,
    order: 4,
  },
  {
    slug: "web-pedia-final",
    title: "Web-Pedia v2",
    badge: "Team Project [FINAL] · 2026-1",
    summary: "웹 취약점 설명과 퀴즈를 담은 팀 백과사전 (기말).",
    category: "security",
    kind: "team",
    stack: ["HTML", "CSS", "JavaScript"],
    icon: "shield",
    githubUrl: "https://github.com/chael2/web-fin-team",
    deployUrl: "https://web-fin-team.vercel.app/",
    showOnGithub: true,
    order: 5,
  },
  {
    slug: "web-pedia-mid",
    title: "Web-Pedia (중간)",
    badge: "Team Project [MID] · 2026-1",
    summary: "웹 표준·보안 취약점 백과사전 (중간).",
    category: "web",
    kind: "team",
    stack: ["HTML", "CSS", "JavaScript"],
    icon: "shield",
    githubUrl: "https://github.com/chael2/web-mid-team",
    deployUrl: "https://web-mid-team.vercel.app/",
    showOnGithub: true,
    order: 6,
  },
  {
    slug: "portfolio-final",
    title: "Chael2's Portfolio (기말)",
    badge: "Portfolio [FINAL]",
    summary: "HTML/CSS/JS 포트폴리오 (기말).",
    category: "web",
    kind: "assignment",
    stack: ["HTML", "CSS", "JavaScript"],
    icon: "id",
    githubUrl: "https://github.com/chael2/web-fin-portfolio",
    deployUrl: "https://chael2-fin-portfolio.vercel.app/",
    showOnGithub: true,
    order: 7,
  },
  {
    slug: "portfolio-mid",
    title: "Chael2's Portfolio (중간)",
    badge: "Portfolio [MID]",
    summary: "첫 HTML/CSS 포트폴리오 (중간).",
    category: "web",
    kind: "assignment",
    stack: ["HTML", "CSS"],
    icon: "id",
    githubUrl: "https://github.com/chael2/web-mid-portfolio",
    deployUrl: "https://web-mid-portfolio.vercel.app/",
    showOnGithub: true,
    order: 8,
  },
  {
    slug: "web-programming-demo",
    title: "Web Programming Demo",
    badge: "WebDemo",
    summary: "HTML·CSS·JS 기초 실습.",
    category: "web",
    kind: "assignment",
    stack: ["HTML", "CSS", "JavaScript"],
    icon: "html",
    githubUrl: "https://github.com/chael2/hcj1",
    deployUrl: "https://hcj1-five.vercel.app/",
    showOnGithub: true,
    order: 9,
  },
  {
    slug: "sql-sandbox",
    title: "SQL Injection Sandbox",
    badge: "Toy Project 1",
    summary: "SQL Injection 공격과 Prepared Statement 방어 비교 시뮬레이터.",
    category: "security",
    kind: "personal",
    stack: ["HTML", "CSS", "JavaScript"],
    icon: "terminal",
    deployUrl: "/toys/sql-sandbox.html",
    order: 10,
  },
  {
    slug: "secure-todo",
    title: "Secure Task Manager",
    badge: "Toy Project 2",
    summary: "Access Key로 XOR·Base64 난독화해 저장하는 할 일 관리 도구.",
    category: "security",
    kind: "personal",
    stack: ["HTML", "CSS", "JavaScript"],
    icon: "key",
    deployUrl: "/toys/secure-todo.html",
    order: 11,
  },
  {
    slug: "arduino-switch",
    title: "Remote Light Switch",
    badge: "Arduino",
    summary: "Arduino 원격 전등 스위치.",
    category: "hardware",
    kind: "team",
    stack: ["C++", "Arduino"],
    icon: "chip",
    order: 12,
  },
  {
    slug: "codeup-java",
    title: "codeup_java",
    badge: "Study",
    summary: "CodeUp Java 기초 100제 풀이.",
    category: "study",
    kind: "personal",
    stack: ["Java"],
    icon: "java",
    githubUrl: "https://github.com/chael2/codeup_java",
    showOnGithub: true,
    order: 13,
  },
];

export const postsSeed = [
  {
    title: "[Linux] SSH 접속하기",
    tag: "Linux",
    summary: "SSH 원격 접속과 기본 명령어 정리.",
    url: "https://chael2.tistory.com/5",
    order: 0,
  },
  {
    title: "[Linux/RCity] Operation RCity0",
    tag: "CTF / Linux",
    summary: "RCity0 Linux 문제 풀이.",
    url: "https://chael2.tistory.com/6",
    order: 1,
  },
  {
    title: "[Kali Linux] VMware에 설치하기",
    tag: "Kali Linux",
    summary: "VMware에 Kali Linux 설치와 초기 설정.",
    url: "https://chael2.tistory.com/3",
    order: 2,
  },
];

export const blogCategories = [
  { name: "Linux", desc: "명령어, SSH, 파일 시스템", icon: "linux", url: "https://chael2.tistory.com/category/%5BLinux%5D" },
  { name: "Others", desc: "문제 풀이, 취약점 분석", icon: "shield", url: "https://chael2.tistory.com/category/%5BOthers%5D" },
  { name: "Web", desc: "웹 개발 기록", icon: "terminal", url: "https://chael2.tistory.com/category/%5BWeb%5D" },
];
