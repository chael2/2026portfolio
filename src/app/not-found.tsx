import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-2 text-[1.75rem] font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 text-muted">주소가 바뀌었거나 없는 페이지예요.</p>
      <Link href="/" className="link mt-6 inline-block">
        홈으로 돌아가기
      </Link>
    </div>
  );
}
