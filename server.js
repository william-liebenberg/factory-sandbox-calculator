// Serves the calculator page on http://localhost:3000 (PORT changes it).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const routes = { "/": "public/index.html" };

const server = createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");
  const file = routes[url.pathname] ?? url.pathname.slice(1);
  const resolved = path.resolve(root, file);
  const allowed = ["public", "src"].some((dir) => resolved.startsWith(path.resolve(root, dir) + path.sep));
  if (!allowed) return response.writeHead(404).end("Not found");
  try {
    const body = await readFile(resolved);
    response.writeHead(200, { "content-type": types[path.extname(resolved)] ?? "application/octet-stream" }).end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => console.log(`Calculator on http://localhost:${port}`));
