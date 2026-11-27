import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("./app", import.meta.url)));
const args = process.argv.slice(2);
const portFlag = args.indexOf("--port");
const candidate = portFlag >= 0 ? Number(args[portFlag + 1]) : 8080;
if (portFlag >= 0 && (!Number.isInteger(candidate) || candidate < 1 || candidate > 65535)) {
  console.error("--port must be an integer from 1 to 65535");
  process.exitCode = 1;
} else {
  const port = candidate;
  const types: Record<string,string> = {
    ".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",
    ".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".json":"application/json; charset=utf-8",
    ".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png"
  };
  createServer((request,response) => {
    let path = "/";
    try { path = decodeURIComponent(new URL(request.url || "/", "http://local").pathname); }
    catch { response.writeHead(400).end("Bad request"); return; }
    if (path.endsWith("/")) path += "index.html";
    const file = resolve(join(root, normalize(path)));
    // Check the path boundary after normalization to reject traversal outside app/.
    if (file !== root && !file.startsWith(root + sep)) { response.writeHead(403).end("Forbidden"); return; }
    try {
      const info = statSync(file);
      if (!info.isFile()) throw new Error("not a file");
      response.writeHead(200, {"content-type": types[extname(file).toLowerCase()] || "application/octet-stream","content-length":info.size,"cache-control":"no-store"});
      createReadStream(file).pipe(response);
    } catch { response.writeHead(404).end("Not found"); }
  }).listen(port, "127.0.0.1", () => console.log("The Price Ledger is on http://127.0.0.1:" + port));
}
