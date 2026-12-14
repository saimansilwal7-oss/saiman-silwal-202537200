const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const PORT = Number(process.env.PORT) || 3000;
const dataFile = path.join(__dirname, "students.json");
const send = (res, status, type, body) => { res.writeHead(status, { "Content-Type": type, "X-Content-Type-Options": "nosniff" }); res.end(body); };
http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (req.method !== "GET") return send(res, 405, "text/plain; charset=utf-8", "Method Not Allowed");
  if (url.pathname === "/") return send(res, 200, "text/plain; charset=utf-8", "Welcome to Saiman's Web Programming server.");
  if (url.pathname === "/time") return send(res, 200, "application/json; charset=utf-8", JSON.stringify({ now: new Date().toISOString() }));
  if (url.pathname === "/health") return send(res, 200, "application/json; charset=utf-8", JSON.stringify({ status: "ok" }));
  if (url.pathname === "/data") { try { const data = await fs.readFile(dataFile, "utf8"); JSON.parse(data); return send(res, 200, "application/json; charset=utf-8", data); } catch { return send(res, 500, "application/json; charset=utf-8", JSON.stringify({ error: "Student data unavailable" })); } }
  return send(res, 404, "application/json; charset=utf-8", JSON.stringify({ error: "Route not found" }));
}).listen(PORT, () => console.log("Server running at http://localhost:" + PORT));
