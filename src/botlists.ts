// User-Agent substrings that identify crawlers / link-preview fetchers / bots.
// Matched case-insensitively against the incoming User-Agent. Anything matched
// here NEVER reaches the real destination — it is served the decoy blog.
export const botUserAgents = [
  // --- Reddit (the primary concern) ---
  "redditbot",
  "reddit",

  // --- Search engines ---
  "googlebot",
  "google-inspectiontool",
  "developers.google.com",
  "bingbot",
  "slurp",
  "duckduckbot",
  "baiduspider",
  "yandexbot",
  "yeti",
  "sogou",
  "exabot",
  "petalbot",
  "applebot",
  "trendictionbot",

  // --- Social / messaging link-preview fetchers ---
  "facebookexternalhit",
  "facebot",
  "twitterbot",
  "linkedinbot",
  "telegrambot",
  "whatsapp",
  "discordbot",
  "slackbot",
  "skypeuripreview",
  "vkshare",
  "pinterest",
  "embedly",
  "bitlybot",
  "quora link preview",
  "nuzzel",
  "flipboard",

  // --- SEO / marketing crawlers ---
  "ahrefsbot",
  "semrushbot",
  "mj12bot",
  "dotbot",
  "dataforseo",
  "seznambot",

  // --- AI / archive crawlers ---
  "gptbot",
  "ccbot",
  "claudebot",
  "anthropic",
  "amazonbot",
  "bytespider",
  "ia_archiver",
  "archive.org_bot",

  // --- Generic automation / HTTP client signatures ---
  "bot",
  "crawler",
  "spider",
  "scraper",
  "scrapy",
  "preview",
  "fetch",
  "curl",
  "wget",
  "libwww",
  "python",
  "python-requests",
  "aiohttp",
  "httpx",
  "axios",
  "node-fetch",
  "go-http-client",
  "http-client",
  "http_client",
  "okhttp",
  "java",
  "apache-httpclient",
  "guzzle",
  "postman",
  "insomnia",

  // --- Headless / automation frameworks ---
  "headless",
  "phantomjs",
  "puppeteer",
  "playwright",
  "selenium",
];
