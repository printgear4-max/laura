"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.render404 = void 0;
const render404 = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<title>Link Not Found</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
    background: linear-gradient(135deg, #6B4CE6 0%, #8B5CF6 30%, #7C3AED 60%, #5B21B6 100%);
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI",
      Roboto, "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: #1f2937;
  }

  .card {
    width: 100%;
    max-width: 420px;
    padding: 40px 32px 32px;
    background: #fff;
    border-radius: 24px;
    box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.3);
    text-align: center;
    animation: enter 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  .icon-wrap {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: #fef2f2;
    margin-bottom: 24px;
  }
  .icon-wrap svg {
    width: 32px;
    height: 32px;
    color: #ef4444;
  }

  h1 {
    font-size: 24px;
    font-weight: 700;
    color: #111827;
    letter-spacing: -0.02em;
    margin-bottom: 12px;
  }

  .desc {
    font-size: 15px;
    line-height: 1.6;
    color: #6b7280;
    margin-bottom: 28px;
  }

  .info-box {
    text-align: left;
    background: #f9fafb;
    border-radius: 14px;
    padding: 20px 22px;
    margin-bottom: 28px;
  }
  .info-box .info-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 600;
    color: #374151;
    margin-bottom: 12px;
  }
  .info-box .info-title svg {
    width: 16px;
    height: 16px;
    color: #9ca3af;
    flex-shrink: 0;
  }
  .info-box ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .info-box li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 14px;
    line-height: 1.5;
    color: #6b7280;
  }
  .info-box li::before {
    content: "\\2022";
    color: #d1d5db;
    flex-shrink: 0;
    line-height: 1.5;
  }

  .go-back {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 48px;
    padding: 0 20px;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    background: #fff;
    color: #374151;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
  }
  .go-back:hover { background: #f9fafb; border-color: #d1d5db; }
  .go-back:active { transform: scale(0.98); }
  .go-back:focus-visible { outline: 2px solid #7c3aed; outline-offset: 2px; }
  .go-back svg { width: 18px; height: 18px; }

  .home-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 16px;
    font-size: 14px;
    color: #6b7280;
    text-decoration: none;
    transition: color 0.15s ease;
  }
  .home-link:hover { color: #374151; }
  .home-link svg { width: 16px; height: 16px; }

  .footer {
    margin-top: 32px;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.7);
    animation: enter 0.4s 0.08s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes enter {
    from { opacity: 0; transform: translateY(10px) scale(0.98); }
    to { opacity: 1; transform: none; }
  }

  @media (max-width: 480px) {
    .card { padding: 32px 22px 24px; border-radius: 20px; }
    h1 { font-size: 22px; }
    .info-box { padding: 16px 18px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .card, .footer { animation: none; }
    .go-back { transition: none; }
    .go-back:active { transform: none; }
  }
</style>
</head>
<body>
  <div class="card">
    <div class="icon-wrap" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    </div>
    <h1>Oops! Link Not Found</h1>
    <p class="desc">The link you're looking for doesn't exist or may have been moved or deleted.</p>
    <div class="info-box">
      <div class="info-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
        This might happen if:
      </div>
      <ul>
        <li>The link was typed incorrectly</li>
        <li>The link has been moved or deleted</li>
        <li>The link has expired or is no longer active</li>
      </ul>
    </div>
    <button type="button" class="go-back" onclick="history.back()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 12H5"/>
        <path d="m12 19-7-7 7-7"/>
      </svg>
      Go Back
    </button>
    <a href="/" class="home-link">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
      Return to Homepage
    </a>
  </div>
  <p class="footer">If you believe this is an error, please contact support</p>
</body>
</html>`;
exports.render404 = render404;
//# sourceMappingURL=notFound.js.map