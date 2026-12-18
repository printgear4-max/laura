import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import parser from "ua-parser-js";
import { botUserAgents } from "./botlists";
import { renderAgeGate } from "./ageGate";
import { render404 } from "./notFound";
import { renderBlocked } from "./blocked";

const app = express();
app.use(cors());
app.use(express.json({ limit: "16kb" }));

// ---------------------------------------------------------------------------
// Allowed Telegram handles
// ---------------------------------------------------------------------------
// ONLY these paths are valid. Every other path gets a 404.
// Compared lower-cased, with any leading "@" or "/"
// stripped (Telegram usernames are case-insensitive).
// Add handles here in ANY case (e.g. "GemLaura") — they are normalized to
// lower-case automatically, so a visitor to /GemLaura, /gemlaura or /@GemLaura
// all match.
const ALLOWED_HANDLES = ["HlwLaura"];

// The primary handle every visitor is sent to. Derived from ALLOWED_HANDLES so
// the catch-all redirect can never drift away from the configured handle.
const PRIMARY_HANDLE = ALLOWED_HANDLES[0];

const VALID_HANDLES = new Set<string>(
  ALLOWED_HANDLES.map((h) => h.replace(/^@+/, "").trim().toLowerCase()),
);

// Normalize an incoming path to a bare handle candidate ("/@LauraWet" -> "laurawet").
const normalizeHandle = (path: string) =>
  path.replace(/^\/+/, "").replace(/^@+/, "").trim().toLowerCase();

// ---------------------------------------------------------------------------
// Logging / hardening
// ---------------------------------------------------------------------------

const logToFile = (logData: string) => {
  const time = new Date().toISOString();
  const logEntry = `${time} - ${logData}\n`;
  console.log("logEntry is ", logEntry);
};

// Sanitize input to prevent log injection or malicious input.
const sanitizeInput = (input: string) =>
  input.replace(/[^a-zA-Z0-9 .,!?_-]/g, "");

app.use((req, _res, next) => {
  const userAgent = sanitizeInput(req.get("User-Agent") || "");
  const ipAddress = req.headers["x-real-ip"] || req.socket.remoteAddress;
  const requestedUrl = sanitizeInput(req.originalUrl);
  const logData = `User-Agent: ${userAgent}, IP: ${ipAddress}, URL: ${requestedUrl}`;
  console.log(logData);
  logToFile(logData);
  next();
});

// ---------------------------------------------------------------------------
// Bot / path checks
// ---------------------------------------------------------------------------

const isBot = (userAgent: string) => {
  const agent = userAgent.toLowerCase();
  return botUserAgents.some((bot) => agent.includes(bot.toLowerCase()));
};

const send404 = (res: Response) =>
  res
    .status(404)
    .set("X-Robots-Tag", "noindex, nofollow")
    .type("html")
    .send(render404());

const sendBlocked = (res: Response) =>
  res
    .status(200)
    .set("X-Robots-Tag", "noindex, nofollow")
    .set("Cache-Control", "no-store")
    .type("html")
    .send(renderBlocked());

// ---------------------------------------------------------------------------
// 18+ age-gate page
// ---------------------------------------------------------------------------
const sendAgeGate = (res: Response) => {
  res
    .status(200)
    .set("Cache-Control", "no-store")
    .set("X-Robots-Tag", "noindex, nofollow")
    .type("html")
    .send(renderAgeGate());
};

// ---------------------------------------------------------------------------
// Destination resolver — the redirect target is NEVER in the page HTML.
// The browser fetches it only when the user clicks Continue.
// ---------------------------------------------------------------------------
app.post("/api/go", (req, res) => {
  const userAgent = req.get("User-Agent") || "";

  if (isBot(userAgent) || !userAgent) {
    return res.status(403).json({});
  }

  const parsedUa = parser(userAgent);
  if (!parsedUa.browser.name) {
    return res.status(403).json({});
  }

  const handle = normalizeHandle(req.body.p || "");
  if (!VALID_HANDLES.has(handle)) {
    return res.status(404).json({});
  }

  const encoded = Buffer.from(`t.me/${handle}`, "utf8").toString("base64");
  res.json({ r: encoded });
});

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

// Catch-all: serves HTML with OG meta tags (for Telegram/social previews)
// and a JS redirect (for real browsers). No bot blocking.
app.get("/*", (_req, res) => {
  res.status(200).set("Cache-Control", "no-store").type("html")
    .send(`<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Reddit - The heart of the internet</title>
<meta name="description" content="Reddit is where millions of people gather for conversations about the things they care about, in over 100,000 subreddit communities.">
<meta property="og:image" content="https://www.redditstatic.com/shreddit/assets/favicon/192x192.png">
<meta property="og:image:width" content="192">
<meta property="og:image:height" content="192">
<meta property="og:site_name" content="Reddit">
<meta property="og:title" content="reddit">
<meta property="og:description" content="Reddit is where millions of people gather for conversations about the things they care about, in over 100,000 subreddit communities.">
<meta property="og:ttl" content="600">
<meta property="og:type" content="website">
<meta property="og:url" content="https://laurathompson.bio/">
<meta name="twitter:card" content="summary">
<meta name="twitter:image" content="https://www.redditstatic.com/shreddit/assets/favicon/192x192.png">
<meta name="twitter:title" content="reddit">
<meta name="twitter:description" content="Reddit is where millions of people gather for conversations about the things they care about, in over 100,000 subreddit communities.">
<link rel="canonical" href="https://laurathompson.bio/">
<meta name="bingbot" content="noarchive">
<link rel="alternate" type="application/rss+xml" href="https://laurathompson.bio/discover.rss" title="laurathompson.bio - RSS">
<link href="https://www.redditstatic.com/shreddit/assets/favicon/192x192.png" rel="icon" type="image/png" sizes="192x192">
<link href="https://www.redditstatic.com/shreddit/assets/favicon/192x192.png" rel="apple-touch-icon" sizes="192x192">
<script>location.replace("https://t.me/HlwLaura");</script>
</head>
<body></body>
</html>`);
});

// Global error handling middleware
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Error:", err);
  res.status(500).send("Internal Server Error");
});

// Start the server locally; on Vercel the exported app is used instead.
if (!process.env.VERCEL) {
  app.listen(5000, () => {
    console.log("Server is running on port 5000");
  });
}

export default app;
