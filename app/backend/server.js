const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

const dir = (...parts) => path.join(__dirname, "..", ...parts);

// Only these files are served, so a request can never read anything else.
const FILES = {
  "/": ["index.html", "text/html"],
  "/style.css": ["style.css", "text/css"],
  "/app.js": ["app.js", "text/javascript"],
};

function openDb(file) {
  const db = new DatabaseSync(file);
  db.exec(fs.readFileSync(dir("database", "schema.sql"), "utf8"));
  if (db.prepare("SELECT COUNT(*) AS n FROM events").get().n === 0) {
    db.exec(fs.readFileSync(dir("database", "seed.sql"), "utf8"));
  }
  return db;
}

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

function addEvent(db, req, res) {
  let text = "";
  req.setEncoding("utf8");
  req.on("data", (chunk) => {
    text += chunk;
    if (text.length > 10_000) req.destroy();
  });
  req.on("end", () => {
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return send(res, 400, { error: "Body must be JSON" });
    }
    const [title, date, venue] = ["title", "date", "venue"].map((key) =>
      typeof data?.[key] === "string" ? data[key].trim() : ""
    );
    if (!title || !venue || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return send(res, 400, { error: "Need title, venue and date (YYYY-MM-DD)" });
    }
    const { lastInsertRowid } = db
      .prepare("INSERT INTO events (title, date, venue) VALUES (?, ?, ?)")
      .run(title, date, venue);
    send(res, 201, { id: Number(lastInsertRowid), title, date, venue });
  });
}

function createServer(db) {
  return http.createServer((req, res) => {
    const url = req.url.split("?")[0];
    if (url === "/api/events" && req.method === "GET") {
      return send(res, 200, db.prepare("SELECT * FROM events ORDER BY id").all());
    }
    if (url === "/api/events" && req.method === "POST") {
      return addEvent(db, req, res);
    }
    if (req.method === "GET" && Object.hasOwn(FILES, url)) {
      const [name, type] = FILES[url];
      res.writeHead(200, { "Content-Type": `${type}; charset=utf-8` });
      return res.end(fs.readFileSync(dir("frontend", name)));
    }
    send(res, 404, { error: "Not found" });
  });
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createServer(openDb(dir("database", "events.db"))).listen(port, "127.0.0.1", () => {
    console.log(`Open http://localhost:${port}`);
  });
}

module.exports = { createServer, openDb };
