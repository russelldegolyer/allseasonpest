// Sends allseasonpestllc.com (no www) to www in one hop, with the full HSTS header on the redirect itself.
// A vercel.json redirect can't do this: Vercel answers redirects with its default HSTS, which blocks the preload list.
// The matcher only runs this for the bare domain, so www visits never touch it.
export const config = {
  matcher: [{ source: "/:path*", has: [{ type: "host", value: "allseasonpestllc.com" }] }],
};

export default function middleware(request) {
  const url = new URL(request.url);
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
