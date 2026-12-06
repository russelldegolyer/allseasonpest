// Sends allseasonpestllc.com (no www) to www in one hop, with the full HSTS header on the redirect itself.
// A vercel.json redirect can't do this: Vercel answers redirects with its default HSTS, which blocks the preload list.
// Vercel only accepts path matchers here, so the host check is in the function: www visits pass straight through.
export const config = { matcher: "/:path*", runtime: "nodejs" };

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname !== "allseasonpestllc.com") return;
  url.protocol = "https:";
  url.host = "www.allseasonpestllc.com";
  url.port = "";
  return new Response(null, {
    status: 308,
    headers: {
      Location: url.toString(),
      "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
    },
  });
}
