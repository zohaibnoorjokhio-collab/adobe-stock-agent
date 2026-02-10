const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT_DIR = __dirname;

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

const sendResponse = (res, statusCode, data, contentType = "text/plain") => {
  res.writeHead(statusCode, { "Content-Type": contentType });
  res.end(data);
};

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host}`);
  let requestedPath = decodeURIComponent(requestUrl.pathname);

  if (requestedPath === "/") {
    requestedPath = "/index.html";
  }

  const filePath = path.join(ROOT_DIR, requestedPath);

  if (!filePath.startsWith(ROOT_DIR)) {
    sendResponse(res, 400, "Invalid request");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      sendResponse(res, 404, "Not found");
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = contentTypes[extension] || "application/octet-stream";
    sendResponse(res, 200, data, contentType);
  });
});

server.listen(PORT, () => {
  console.log(`Adobe Stock CSV Generator running at http://localhost:${PORT}`);
});
