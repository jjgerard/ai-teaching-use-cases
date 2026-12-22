// Tiny redirect-only server for the retired Fly.io deployment.
// Sends every request to the GitHub Pages copy of the site.
const http = require("http");

const BASE = "https://jjgerard.github.io/ai-teaching-use-cases/";

function target(url) {
  const u = new URL(url, "http://x");
  const p = u.pathname;
  // Home, and the old API / submit / admin routes, go to the catalog.
  if (p === "/" || p.startsWith("/api/") || p === "/submit.html" || p === "/admin.html") {
    return BASE;
  }
  // Every other page or file lives under public/ on the static site.
  return BASE + "public" + p + u.search;
}

http
  .createServer((req, res) => {
    res.writeHead(301, { Location: target(req.url), "Cache-Control": "public, max-age=86400" });
    res.end();
  })
  .listen(process.env.PORT || 3000, "0.0.0.0");
