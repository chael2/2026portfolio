import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

const TAGS = ["profile", "projects", "skills", "posts", "github"];

/** 길이가 달라도 예외 없이, 비교 시간으로 값을 추측할 수 없게 비교 */
function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/**
 * POST /api/revalidate  (헤더 x-revalidate-secret: <REVALIDATE_SECRET>)
 * `npm run seed`로 DB 내용을 바꾸거나 블로그 글·GitHub 저장소가 바뀐 뒤 호출하면 캐시를 바로 갱신합니다.
 * 비밀값은 URL에 넣으면 접속 로그에 남을 수 있어 헤더로만 받습니다.
 */
export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET;
  const given = request.headers.get("x-revalidate-secret") ?? "";
  if (!expected || !safeEqual(given, expected)) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  for (const tag of TAGS) revalidateTag(tag, "max");
  return Response.json({ ok: true, revalidated: TAGS });
}
