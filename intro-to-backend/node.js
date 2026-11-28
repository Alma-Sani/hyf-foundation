import express from "express";
import { DatabaseSync } from "node:sqlite";
const app = express();
const db = new DatabaseSync("tasks.sqlite3", { readOnly: true });

app.get("/user-count", (request, response) => {
  const result = db.prepare('SELECT COUNT(*) AS count FROM "user"').get();
  response.json({ count: result.count });
});
app.get("/", (request, response) => {
  response.send(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>User Dashboard</title>
        <style>
          body {
            margin: 0;
            min-height: 100vh;
            display: grid;
            place-items: center;
            background: #eef2ff;
            color: #172554;
            font-family: system-ui, sans-serif;
          }

          main {
            padding: 2rem;
            border-radius: 1rem;
            background: white;
            text-align: center;
            box-shadow: 0 8px 24px #17255420;
          }
        </style>
      </head>
      <body>
        <main>
          <h1>Total users</h1>
          <p id="count" role="status">Loading…</p>
        </main>

        <script>
          const countElement = document.querySelector("#count");

          async function showUserCount() {
            try {
              const response = await fetch("/user-count");
              if (!response.ok) {
                throw new Error("Request failed");
              }

              const data = await response.json();
              countElement.textContent = data.count;
            } catch {
              countElement.textContent = "User count is unavailable.";
            }
          }

          showUserCount();
        </script>
      </body>
    </html>
  `);
});
app.get("/health", (request, response) => {
  response.json({ status: "ok" });
});
app.get("/server-time", (request, response) => {
  response.json({ time: new Date().toISOString() });
});
app.get("/api-info", (request, response) => {
  response.json({
    name: "User API",
    routes: ["/", "/health", "/server-time", "/api-info"],
  });
});
app.listen(3000, (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Server is running on port 3000");
  }
});
