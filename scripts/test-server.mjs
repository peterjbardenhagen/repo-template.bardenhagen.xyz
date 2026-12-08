import { spawn } from "node:child_process";

const port = 32000 + (process.pid % 1000);
const origin = `http://127.0.0.1:${port}`;
const child = spawn(process.execPath, ["server.js"], {
  cwd: process.cwd(),
  env: { ...process.env, PORT: String(port) },
  stdio: "ignore",
});

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`${origin}/healthz`);
      if (response.status === 200) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error("Static server did not become ready");
}

async function expect(path, status, contentType) {
  const response = await fetch(`${origin}${path}`, { redirect: "manual" });
  if (response.status !== status) throw new Error(`${path}: expected ${status}, got ${response.status}`);
  if (contentType && !response.headers.get("content-type")?.includes(contentType)) {
    throw new Error(`${path}: expected content type ${contentType}, got ${response.headers.get("content-type")}`);
  }
  return response;
}

try {
  await waitForServer();

  const guide = await expect("/engineering/template-guide/", 200, "text/html");
  const guideHtml = await guide.text();
  if (!guideHtml.includes("Repository template guide")) throw new Error("Template guide HTML title missing");

  const sdlc = await expect("/agentic/sdlc/", 200, "text/html");
  if (!(await sdlc.text()).includes("Agentic software development lifecycle")) {
    throw new Error("Agentic SDLC HTML title missing");
  }

  for (const path of ["/engineering/template-guide.md", "/agentic/sdlc.md"]) {
    const redirect = await expect(path, 308);
    const expected = path.slice(0, -3) + "/";
    if (redirect.headers.get("location") !== expected) {
      throw new Error(`${path}: expected redirect to ${expected}`);
    }
  }

  const sitemap = await expect("/sitemap.xml", 200, "application/xml");
  if (!(await sitemap.text()).includes("https://repo-template.bardenhagen.xyz/")) {
    throw new Error("Sitemap does not use the canonical host");
  }

  const robots = await expect("/robots.txt", 200, "text/plain");
  if (!(await robots.text()).includes("Sitemap: https://repo-template.bardenhagen.xyz/sitemap.xml")) {
    throw new Error("robots.txt does not reference the canonical sitemap");
  }

  const missing = await expect("/not-a-real-page/", 404, "text/html");
  if (!(await missing.text()).includes("404")) throw new Error("Custom 404 page not served");

  const post = await fetch(`${origin}/`, { method: "POST" });
  if (post.status !== 405) throw new Error(`POST should return 405, got ${post.status}`);

  const headers = await expect("/", 200, "text/html");
  if (headers.headers.get("x-content-type-options") !== "nosniff") throw new Error("Missing nosniff header");
  if (!headers.headers.get("strict-transport-security")) throw new Error("Missing HSTS header");

  console.log("Static server smoke tests passed: HTML routes, Markdown redirects, sitemap, robots, 404, methods and security headers.");
} finally {
  child.kill("SIGTERM");
}
