"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type Line = { id: number; kind?: "input" | "error"; content: ReactNode };

type Props = {
  profile: { name: string; handle: string; headline?: string };
  skills: { name: string; note?: string }[];
  projects: { title: string; badge?: string; summary: string; kind: string; deployUrl?: string; githubUrl?: string }[];
};

const HELP: [string, string][] = [
  ["about", "프로필 보기"],
  ["skills", "기술 스택 보기"],
  ["projects", "프로젝트 목록 보기"],
  ["security", "이 사이트에 적용한 보안 설정 보기"],
  ["toy1 / toy2", "토이 프로젝트 보기"],
  ["clear", "화면 지우기"],
];

const KIND_LABEL: Record<string, string> = { team: "팀", personal: "개인", assignment: "과제" };

/** 보안 CLI 터미널 (기존 js/terminal.js를 React 상태 기반으로 이식, skills/projects는 DB 데이터 사용) */
export default function CyberTerminal({ profile, skills, projects }: Props) {
  const introLine = (id: number): Line => ({ id, content: <Intro name={profile.name} handle={profile.handle} /> });
  const [lines, setLines] = useState<Line[]>(() => [introLine(0)]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const idRef = useRef(0);
  const timers = useRef<ReturnType<typeof setInterval>[]>([]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const nextId = () => ++idRef.current;
  const push = useCallback((content: ReactNode, kind?: Line["kind"]) => {
    const id = nextId();
    setLines((ls) => [...ls, { id, kind, content }]);
    return id;
  }, []);
  const stopTimers = () => {
    timers.current.forEach((t) => clearInterval(t));
    timers.current = [];
  };

  // 언마운트 시 진행 중인 애니메이션 타이머 정리
  useEffect(() => stopTimers, []);

  // 새 줄이 생기면 터미널 안에서만 맨 아래로 스크롤 (페이지 전체는 움직이지 않음)
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const showSecurity = () => {
    push(
      <div className="mt-1 text-xs leading-6">
        <span className="font-bold text-[#e9e4d4]">[SECURITY CONFIG]</span>
        <br />- HTTP 보안 헤더: CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy
        <br />- 방명록: zod 서버 검증, React 출력 이스케이프, honeypot, IP 해시 기준 1분 3회 제한
        <br />- 로그인: scrypt 해시, HMAC 서명 쿠키, 15분 5회 실패 시 잠금
        <br />- DB: sanitizeFilter로 NoSQL Injection 방지
        <br />-{" "}
          <a href="/security" className="font-bold text-success underline">
            자세히 보기 (/security)
          </a>
      </div>,
    );
  };

  const toy = (slugTitle: string, label: string) => {
    const p = projects.find((x) => x.title === slugTitle);
    if (!p) return push("프로젝트 정보를 찾을 수 없습니다.", "error");
    push(
      <div className="mt-1 text-xs leading-6">
        <span className="font-bold text-[#8fcfae]">[{label}]</span>
        <br />- <span className="text-[#e9e4d4]">Description:</span> {p.summary}
        {p.deployUrl && (
          <>
            <br />-{" "}
            <a href={p.deployUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-success underline">
              [Open Live Demo]
            </a>
          </>
        )}
      </div>,
    );
  };

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    push(
      <>
        <span className="text-[#8fcfae]">&gt; {profile.handle}.dev $</span> {raw}
      </>,
      "input",
    );
    if (!cmd) return;

    switch (cmd) {
      case "help":
        push(
          <table className="mt-1 w-full text-xs leading-6">
            <tbody>
              {HELP.map(([c, d]) => (
                <tr key={c}>
                  <td className="w-24 pr-2 align-top text-[#8fcfae]">{c}</td>
                  <td className="text-[#8a90a2]">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>,
        );
        break;
      case "about":
        push(
          <div className="mt-1 leading-7">
            <span className="font-bold text-[#e9e4d4]">[PROFILE]</span>
            <br />- <span className="text-[#8fcfae]">Name:</span> {profile.name}({profile.handle}.dev)
            <br />- <span className="text-[#8fcfae]">Major:</span> 정보보호학 전공
            <br />- <span className="text-[#8fcfae]">Focus:</span> 취약점 분석, 악성코드 분석
          </div>,
        );
        break;
      case "skills":
        push(
          <div className="mt-1 text-xs leading-6">
            <span className="font-bold text-[#e9e4d4]">[SKILLS]</span>
            {skills.map((s) => (
              <div key={s.name}>
                - <span className="text-[#8fcfae]">{s.name}</span> : {s.note}
              </div>
            ))}
          </div>,
        );
        break;
      case "projects":
        push(
          <div className="mt-1 text-xs leading-6">
            <span className="font-bold text-[#e9e4d4]">[PROJECTS]</span>
            {projects.map((p, i) => (
              <div key={p.title}>
                {i + 1}. <span className="font-semibold text-[#8fcfae]">{p.title}</span>{" "}
                <span className="text-[#8a90a2]">({KIND_LABEL[p.kind] ?? p.kind})</span>
              </div>
            ))}
          </div>,
        );
        break;
      case "security":
      case "scan":
        showSecurity();
        break;
      case "toy1":
        toy("SQL Injection Sandbox", "TOY PROJECT 1 - SQL INJECTION SANDBOX");
        break;
      case "toy2":
        toy("Secure Task Manager", "TOY PROJECT 2 - SECURE TASK MANAGER");
        break;
      case "clear":
        stopTimers();
        setLines([introLine(nextId())]);
        break;
      default:
        push(
          <>
            Command not found: &quot;{raw}&quot;. Type <span className="text-[#e9e4d4]">&quot;help&quot;</span> for a list of available commands.
          </>,
          "error",
        );
    }
  };

  return (
    <div
      className="overflow-hidden rounded-[10px] border border-line bg-terminal font-mono text-[#e6e5e0]"
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-[10px] rounded-full bg-white/15" />
          <span className="size-[10px] rounded-full bg-white/15" />
          <span className="size-[10px] rounded-full bg-white/15" />
        </div>
        <span className="text-xs text-[#8a90a2]">{profile.handle}@portfolio: ~</span>
      </div>

      <div
        ref={bodyRef}
        className="terminal-scroll h-72 overflow-y-auto p-4 text-[13px] leading-relaxed sm:h-80 sm:p-5"
        role="log"
        aria-live="polite"
      >
        {lines.map((l) => (
          <div key={l.id} className={`mb-2.5 break-words ${l.kind === "error" ? "text-[#f87171]" : ""}`}>
            {l.content}
          </div>
        ))}

        <form
          className="flex items-center gap-1.5"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
            if (value.trim()) setHistory((h) => [value, ...h].slice(0, 30));
            setHIdx(-1);
            setValue("");
          }}
        >
          <label htmlFor="cli" className="shrink-0 text-[#8fcfae]">
            {profile.handle} $
          </label>
          <input
            id="cli"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && history.length) {
                e.preventDefault();
                const i = Math.min(hIdx + 1, history.length - 1);
                setHIdx(i);
                setValue(history[i]);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                const i = hIdx - 1;
                setHIdx(Math.max(i, -1));
                setValue(i >= 0 ? history[i] : "");
              }
            }}
            placeholder="help 입력"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="send"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-[#e9e4d4] caret-[#e9e4d4] outline-none placeholder:text-[#5d6272] sm:text-[13px]"
          />
        </form>
      </div>
    </div>
  );
}

function Intro({ name, handle }: { name: string; handle: string }) {
  return (
    <div>
      <div className="font-bold text-[#8fcfae]">{handle}@portfolio ~ $</div>
      <div className="mt-1">{name}({handle})의 포트폴리오 터미널입니다.</div>
      <div className="mt-2">
        명령어 목록은 <span className="text-[#e9e4d4]">&quot;help&quot;</span>로 볼 수 있습니다.
      </div>
      <hr className="my-3 border-dashed border-white/10" />
    </div>
  );
}
