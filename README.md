# chael2 Portfolio — Next.js + MongoDB

기존 HTML/CSS 기말 포트폴리오(`web-fin-portfolio`)를 **Next.js 16 (App Router) + MongoDB (Mongoose) + Tailwind CSS v4**로 재구축한 버전입니다.

| 구분 | 내용 |
| --- | --- |
| 프레임워크 | Next.js 16.4 App Router, React 19, TypeScript |
| 데이터베이스 | MongoDB Atlas + Mongoose 9 |
| 스타일 | Tailwind CSS v4 (`src/app/globals.css`의 `@theme` 토큰, 라이트·다크 테마) |
| 배포 | Vercel |

## 페이지

| 경로 | 내용 | 데이터 |
| --- | --- | --- |
| `/` | Hero, 보안 CLI 터미널, 대표 프로젝트, 허브 카드 | profile, projects, skills |
| `/about` | 프로필, Core Fields, 기술 스택 | profile, skills |
| `/projects` | 현재 강의 프로젝트(GitHub·배포 주소 분리 표기) + 전체 목록 필터 | projects |
| `/projects/[slug]` | 프로젝트 상세 (역할·기여·트러블슈팅·한계) | projects |
| `/blog` | Tistory 블로그 링크, 카테고리, 최신 글 | profile, posts |
| `/github` | GitHub 프로필, 주요 저장소 | profile, projects |
| `/guestbook` | 방명록 작성(Server Action) / 목록 | guestbook |
| `/security` | 이 사이트에 적용한 보안 설정 | — |
| `/login`, `/admin` | 관리자 로그인, 방명록 삭제 | guestbook |
| `/toys/*.html` | SQL Injection Sandbox, Secure Task Manager (기존 토이 프로젝트 그대로) | — |
| `/api/projects`, `/api/guestbook` | JSON API (GET) | |

## 실행과 데이터

```bash
npm install
npm run dev
```

- `.env.example`을 참고해 `.env.local`(로컬)과 Vercel 환경 변수에 `MONGODB_URI`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`을 넣습니다. 비밀번호 해시와 세션 키는 `npm run hash-password -- "10자 이상 비밀번호"`로 만듭니다.
- `MONGODB_URI`가 없거나 DB에 접속하지 못하면 화면은 `src/data/seed-data.ts`로 그려지고, 방명록만 꺼집니다.
- 내용을 고칠 때: `seed-data.ts` 수정 → `npm run seed` → 배포 사이트는 최대 1시간 안에 갱신 (바로 반영하려면 재배포하거나 `x-revalidate-secret` 헤더로 `POST /api/revalidate`).
