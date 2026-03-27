const http = require("http");

const PORT = process.env.PORT || 10000;

function log(level, message, extra = {}) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    message,
    service: "gonzo-render-test",
    ...extra,
  }));
}

// Heartbeat every 10s
setInterval(() => {
  log("info", "heartbeat", { uptime: process.uptime().toFixed(1) });
}, 10000);

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    log("info", "health check", { method: req.method, path: req.url });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
  } else if (req.url === "/warn") {
    log("warn", "simulated warning", { path: req.url, hint: "disk usage high" });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "warned" }));
  } else if (req.url === "/error") {
    log("error", "simulated error", { path: req.url, code: "ECONNRESET" });
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "error" }));
  } else {
    log("info", "request", { method: req.method, path: req.url });
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("gonzo-render-test alive\n");
  }
});

server.listen(PORT, () => {
  log("info", "server started", { port: PORT });
});
