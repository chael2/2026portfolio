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
      "OWASP Top 10:2025를 12개 미션으로 실습하는 교육용 보안 워게임 사이트. 모든 실습은 실제 공격이 아닌 규칙 기반 시뮬레이션입니다.",
    category: "security",
    kind: "team",
    stack: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "Auth.js", "Vercel"],
    icon: "shield",
    period: "2026.10 – 2026.11",
    role: "팀장 · 정기 회의 운영, 회의록·진척사항 보고서 작성, 기말 단계 코드 구현, 저장소·배포 관리 (중간 버전 코드는 김정은, 기능 기획은 남유진·박다혜 팀원)",
    contributions: [
      "중간 버전을 워게임 구조(미션, FLAG, 힌트, 점수, 리포트)로 개편",
      "이해하기 → 실습하기 → 결과 관찰하기 → 방어하기 → FLAG 제출의 5단계 학습 흐름을 12개 미션 전체에 적용",
      "학습 도구에 맞게 UI를 다시 설계하고 모바일 화면 대응",
      "FLAG 제출 API에 서버 검증, 1분 8회 제한, 형식·크기·미션 ID 입력 검증 적용",
      "자동 테스트 61개와 운영 빌드 대상 API 테스트 5개 작성, TypeScript·ESLint·빌드 통과",
    ],
    troubleshooting: [
      {
        problem: "FLAG가 클라이언트에 노출될 위험",
        cause: "미션 정답을 화면 코드에 두면 브라우저에서 번들을 열어 FLAG를 바로 찾을 수 있음",
        solution: "FLAG를 서버 전용 모듈에만 두고, 시뮬레이션 공격이 성공했을 때만 서버가 반환. 제출도 서버 API에서 검증",
        learned: "클라이언트 코드에 FLAG 문자열이 없는지 테스트로 확인해, 구조를 바꿔도 다시 새지 않게 함",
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
    ],
    githubUrl: "https://github.com/chael2/SecureGuard",
    deployUrl: "https://guarddemo.vercel.app/",
    highlights: [
      "12개 미션: 입력값 검증, 출력값 처리, 요청 검증, 인증 및 세션, 권한 관리, 서버 설정, 패키지 신뢰, 암호화 및 전송, 업무 로직, 데이터 무결성, 로깅 및 경보, 예외 처리",
      "미션마다 5단계 학습 흐름과 FLAG 제출",
      "3단계 힌트(사용 시 감점), 미션별 최고 점수 기록(총 1550점), 대시보드·학습 리포트",
      "진도 저장: 로그인 사용자는 MongoDB, 게스트는 브라우저",
    ],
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
      "보안 이벤트를 모아 서로 연결해 분석하는 개인 프로젝트. 이전에 만든 Suricata 탐지·대응 자동화 시스템에 이어, 탐지 다음 단계인 분석·조사까지 다루도록 기획했습니다.",
    category: "security",
    kind: "personal",
    stack: ["Suricata", "Docker Compose", "WSL2 Ubuntu"],
    icon: "server",
    role: "개인 프로젝트 · 기획, 설계, 개발",
    contributions: [
      "프로젝트 목적과 방향 정하기, 기존 Suricata 프로젝트 코드를 어떻게 관리할지 정리",
      "개발 환경 구성: Windows 11 + WSL2 Ubuntu, Docker Compose, GitHub(SSH), VS Code",
    ],
    highlights: [
      "현재 상태: 기획·설계와 개발 환경 준비 완료, 보안 분석 기능은 개발 중 (공개 저장소 없음)",
      "목표: 침입 탐지 이벤트를 위협 정보·로그와 연결해 분석",
    ],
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
    slug: "portfolio-nextjs",
    title: "Chael2's Portfolio (Next.js + MongoDB)",
    badge: "웹서버프로그래밍",
    summary: "Next.js와 MongoDB로 다시 만든 개인 포트폴리오.",
    category: "web",
    kind: "assignment",
    stack: ["Next.js", "MongoDB", "Tailwind CSS", "Vercel"],
    icon: "next",
    githubUrl: "https://github.com/chael2/webserver-mid-portfolio",
    deployUrl: "https://webserver-mid-portfolio.vercel.app/",
    showOnGithub: true,
    order: 2,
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
    order: 4,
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
    order: 5,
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
    order: 6,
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
    order: 7,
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
    order: 8,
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
    githubUrl: "https://github.com/chael2/sql-sandbox",
    deployUrl: "/toys/sql-sandbox.html",
    order: 9,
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
    githubUrl: "https://github.com/chael2/secure-todo",
    deployUrl: "/toys/secure-todo.html",
    order: 10,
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
    githubUrl: "https://github.com/SCProject-Tech/Arduino",
    order: 11,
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
    order: 12,
  },
];

/** 현재 팀 프로젝트(OWASP Top 10 시연 사이트) 팀원 — 학번 등 개인정보는 넣지 않음 */
export const teamSeed = [
  {
    name: "함유진",
    role: "팀장",
    color: "#b3a6ff",
    githubUrl: "https://github.com/chael2",
    blogUrl: "https://chael2.tistory.com/",
    portfolioUrl: "/",
    order: 0,
  },
  {
    name: "김정은",
    role: "팀원",
    color: "#7fd4c4",
    githubUrl: "https://github.com/kimjungeunn",
    order: 1,
  },
  {
    name: "남유진",
    role: "팀원",
    color: "#9bb7ff",
    githubUrl: "https://github.com/yoojin33",
    blogUrl: "https://blog.naver.com/quarter0330",
    portfolioUrl: "https://nyj-final.vercel.app/",
    order: 2,
  },
  {
    name: "박다혜",
    role: "팀원",
    color: "#e2b866",
    order: 3,
  },
];

/** 이력 정보: 현재 팀 프로젝트 개발 과정 (진행 상황에 맞게 수정하세요) */
export const timelineSeed = [
  {
    step: 1,
    title: "기획 & 설계",
    description: "주제 선정과 역할 분담",
  },
  {
    step: 2,
    title: "취약점 실습 페이지 구현",
    description: "SQL Injection, XSS 등 취약점 체험 페이지",
  },
  {
    step: 3,
    title: "방어 로직 적용",
    description: "취약한 코드와 방어 코드 비교",
  },
  {
    step: 4,
    title: "배포",
    description: "Vercel 배포와 시연 환경 구성",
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
