type Props = {
  githubUrl?: string | null;
  deployUrl?: string | null;
  className?: string;
  size?: "sm" | "md";
};

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** 코드 저장소 / 배포 사이트 링크. 버튼 대신 텍스트 링크로 단순하게 표시 */
export function LinkButtons({ githubUrl, deployUrl, className = "", size = "md" }: Props) {
  if (!githubUrl && !deployUrl) return null;
  const text = size === "sm" ? "text-sm" : "text-[15px]";
  const isWeb = deployUrl?.startsWith("http");
  return (
    <p className={`flex flex-wrap gap-x-4 gap-y-1 ${text} ${className}`}>
      {githubUrl && (
        <a href={githubUrl} {...ext} className="link">
          코드<span aria-hidden> ↗</span>
          <span className="sr-only"> (GitHub, 새 창)</span>
        </a>
      )}
      {deployUrl && (
        <a href={deployUrl} {...ext} className="link">
          {isWeb ? "사이트" : "데모"}
          <span aria-hidden> ↗</span>
          <span className="sr-only"> (새 창)</span>
        </a>
      )}
    </p>
  );
}
