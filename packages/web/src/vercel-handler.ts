import app from "./api/index";

// Some Vercel dispatchers pass the rewritten URL rather than the public URL.
// Restore only the pathname for the internal function target; preserve the
// origin, request method, headers, query parameters, and request body.
const fetch = (request: Request) => {
  const url = new URL(request.url);
  const rewrittenPath = url.searchParams.get("__hk_api_path");
  if (rewrittenPath === null) return app.fetch(request);
  if (url.pathname === "/api/handler") {
    if (rewrittenPath && !rewrittenPath.startsWith("/")) return new Response(null, { status: 404 });
    url.pathname = `/api${rewrittenPath}`;
    if (!/^\/api(?:\/|$)/.test(url.pathname)) return new Response(null, { status: 404 });
  }
  url.searchParams.delete("__hk_api_path");
  return app.fetch(new Request(url, request));
};

export default { fetch };
