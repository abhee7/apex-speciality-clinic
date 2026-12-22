// Serves the static build in /out for local preview: npm start [port]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve("out");
const port = Number(process.argv[2] ?? process.env.PORT ?? 3000);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml",
};

createServer(async (req, res) => {
  const { pathname, search } = new URL(req.url, "http://localhost");
  let file;
  try {
    file = normalize(join(root, decodeURIComponent(pathname)));
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (file !== root && !file.startsWith(root + sep)) return void res.writeHead(403).end();
  let status = 200;
  const info = await stat(file).catch(() => null);
  if (info?.isDirectory()) {
    if (!pathname.endsWith("/")) return void res.writeHead(308, { location: pathname + "/" + search }).end();
    file = join(file, "index.html");
  }
  let body = await readFile(file).catch(() => null);
  if (!body) {
    status = 404;
    file = join(root, "404.html");
    body = await readFile(file).catch(() => "Not found. Run npm run build first.");
  }
  res.writeHead(status, { "content-type": types[extname(file)] ?? "application/octet-stream" }).end(body);
}).listen(port, "127.0.0.1", () => console.log(`Preview: http://localhost:${port}`));
