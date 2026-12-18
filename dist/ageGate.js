"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderAgeGate = void 0;
const renderAgeGate = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#09090b">
<title>Adults Only</title>
<style>
  /* ---- In-app browser overlay (toggled via data attribute before paint) ---- */
  #iab-screen { display: none; }
  html[data-iab] #iab-screen {
    display: flex;
    position: fixed;
    inset: 0;
    z-index: 100;
    overflow-y: auto;
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
    background: var(--bg);
  }
  html[data-iab] body > :not(#iab-screen) { display: none !important; }
  html[data-iab] body { overflow: hidden; }
  /* Platform glyphs: iOS shows "•••", Android shows "⋮" */
  #iab-screen [data-glyph="android"],
  html[data-iab="android"] #iab-screen [data-glyph="ios"] { display: none; }
  html[data-iab="android"] #iab-screen [data-glyph="android"] { display: inline; }

  /* ---- Base theme ---- */
  :root {
    --bg: #09090b;
    --card: #141416;
    --border: rgba(255, 255, 255, 0.08);
    --text: #fafafa;
    --muted: #a1a1aa;
    --subtle: #71717a;
    --btn: #ffffff;
    --btn-hover: #e4e4e7;
    --btn-text: #09090b;
  }

  *, *::before, *::after { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }

  body {
    margin: 0;
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding:
      max(24px, env(safe-area-inset-top))
      max(16px, env(safe-area-inset-right))
      max(24px, env(safe-area-inset-bottom))
      max(16px, env(safe-area-inset-left));
    background:
      radial-gradient(60% 45% at 50% 42%, rgba(255, 255, 255, 0.035), transparent 70%),
      var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI",
      Roboto, "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .card {
    width: 100%;
    max-width: 400px;
    padding: 40px 32px 32px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 24px;
    box-shadow: 0 24px 64px -24px rgba(0, 0, 0, 0.7);
    text-align: center;
    animation: enter 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  .icon {
    font-size: 48px;
    line-height: 1;
    font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif;
    user-select: none;
  }

  h1 {
    margin: 20px 0 10px;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
  }

  .desc {
    margin: 0 0 28px;
    color: var(--muted);
    font-size: 15px;
    line-height: 1.6;
    text-wrap: pretty;
  }

  .btn {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    min-height: 52px;
    padding: 0 20px;
    border: 0;
    border-radius: 14px;
    background: var(--btn);
    color: var(--btn-text);
    font: inherit;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: -0.01em;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    transition: background-color 0.15s ease, transform 0.1s ease, opacity 0.15s ease;
  }
  .btn:hover { background: var(--btn-hover); }
  .btn:active { transform: scale(0.98); }
  .btn:focus-visible { outline: 2px solid var(--text); outline-offset: 3px; }
  .btn[disabled] { cursor: default; opacity: 0.85; }
  /* Manual-fallback state for the in-app escape button */
  .btn[data-state="manual"] {
    background: rgba(255, 255, 255, 0.06);
    color: var(--muted);
    font-size: 14px;
    font-weight: 500;
    box-shadow: none;
  }

  .spinner {
    display: none;
    width: 18px;
    height: 18px;
    border: 2px solid rgba(9, 9, 11, 0.2);
    border-top-color: var(--btn-text);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  .btn.loading .spinner { display: block; }

  .noscript {
    margin: 16px 0 0;
    color: var(--muted);
    font-size: 13px;
  }

  .foot {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0;
    color: var(--subtle);
    font-size: 13px;
    animation: enter 0.35s 0.08s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  .foot svg { width: 14px; height: 14px; flex: none; }

  /* ---- In-app overlay card ---- */
  .iab-card {
    width: 100%;
    max-width: 400px;
    padding: 40px 28px 32px;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 24px;
    box-shadow: 0 24px 64px -24px rgba(0, 0, 0, 0.7);
    text-align: center;
    animation: enter 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  .iab-card h2 {
    margin: 0 0 24px;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.3;
    text-wrap: balance;
  }
  .iab-steps {
    list-style: none;
    margin: 24px 0 0;
    padding: 20px 0 0;
    border-top: 1px solid var(--border);
    text-align: left;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .iab-steps li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 15px;
    line-height: 1.5;
    color: var(--muted);
  }
  .iab-steps .step-num {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1px solid var(--border);
    font-size: 12px;
    font-weight: 600;
    color: var(--subtle);
    font-variant-numeric: tabular-nums;
  }
  .iab-steps .menu-icon {
    display: inline-flex;
    align-items: center;
    height: 24px;
    padding: 0 6px;
    margin: 0 2px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.06);
    font-weight: 700;
    letter-spacing: 2px;
    color: var(--text);
    font-size: 15px;
    line-height: 1;
    vertical-align: top;
  }

  @keyframes enter {
    from { opacity: 0; transform: translateY(8px) scale(0.98); }
    to { opacity: 1; transform: none; }
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  @media (max-width: 480px) {
    .card, .iab-card { padding: 32px 22px 24px; border-radius: 20px; }
    .icon { font-size: 44px; }
    h1 { margin-top: 16px; font-size: 22px; }
    .desc { margin-bottom: 24px; font-size: 14.5px; }
    .iab-card h2 { font-size: 20px; }
  }

  @media (max-height: 520px) {
    body { gap: 12px; }
    .card, .iab-card { padding: 24px 24px 20px; }
    .icon { font-size: 36px; }
    h1 { margin: 12px 0 8px; font-size: 20px; }
    .desc { margin-bottom: 18px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .card, .iab-card, .foot { animation: none; }
    .btn { transition: none; }
    .btn:active { transform: none; }
  }
</style>
<script>
(function () {
  var u = navigator.userAgent;
  var k =
    /(\\bFB[\\w_]+\\/(Messenger))|(^(?!.*\\buseragents)(?!.*\\bIABMV).*(FB_IAB|FBAN).*)/i.test(u) ? "messenger"
    : /\\bInstagram/i.test(u) ? "instagram"
    : /\\bFB[\\w_]+\\/|\\bFacebook/i.test(u) ? "facebook"
    : /\\bTwitter/i.test(u) ? "twitter"
    : /\\bBarcelona/i.test(u) ? "threads"
    : /\\bSnapchat/i.test(u) ? "snapchat"
    : /\\bTikTok|musical_ly|BytedanceWebview/i.test(u) ? "tiktok"
    : /\\bLINE\\//i.test(u) ? "line"
    : /\\bMicroMessenger/i.test(u) ? "wechat"
    : /\\bLinkedInApp/i.test(u) ? "linkedin"
    : /\\bGSA/i.test(u) ? "google"
    : null;
  if (k) {
    var ios = /iPhone|iPad|iPod/i.test(u);
    var v = ios ? +((u.match(/ OS (\\d+)_/) || [])[1] || 0) : 0;
    var and = /android/i.test(u) && !/harmonyos/i.test(u);
    document.documentElement.setAttribute("data-iab", and ? "android" : "");
    window.__IAB = {
      app: k,
      ios: ios,
      android: and,
      iosVersion: v,
      autoEscape: and || (ios && v >= 17),
      manualOnly: !and && v < 17
    };
  }
  if (!k) {
    try {
      if (new URLSearchParams(window.location.search).get("escaped") === "true") {
        document.documentElement.setAttribute("data-auto", "");
      }
    } catch(e) {}
  }
})();
</script>
</head>
<body>
  <!-- In-app browser escape screen -->
  <div id="iab-screen" role="dialog" aria-modal="true" aria-labelledby="iab-title">
    <div class="iab-card">
      <h2 id="iab-title">Open in your browser to continue</h2>
      <button type="button" class="btn" id="iab-go"
        data-manual='Open the menu at the top right, then tap "Open in browser"'>
        <span id="iab-label">Continue</span>
      </button>
      <ol class="iab-steps">
        <li>
          <span class="step-num" aria-hidden="true">1</span>
          <span>Tap <span class="menu-icon"><span data-glyph="ios">&bull;&bull;&bull;</span><span data-glyph="android">&#8942;</span></span> at the top right</span>
        </li>
        <li>
          <span class="step-num" aria-hidden="true">2</span>
          <span>Then <strong style="color:var(--text)">"Open in browser"</strong></span>
        </li>
      </ol>
    </div>
  </div>

  <!-- Age gate -->
  <main class="card" role="dialog" aria-modal="true" aria-labelledby="title" aria-describedby="desc">
    <div class="icon" aria-hidden="true">&#x1F51E;</div>
    <h1 id="title">Adults Only</h1>
    <p class="desc" id="desc">This content is intended for adults aged 18 and older. By continuing, you confirm that you are at least 18 years old.</p>
    <button type="button" class="btn" id="continue">
      <span class="spinner" aria-hidden="true"></span>
      <span class="label">Continue (18+)</span>
    </button>
    <noscript><p class="noscript">Please enable JavaScript to continue.</p></noscript>
  </main>
  <p class="foot">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
    Verified link
  </p>

<script>
(function () {
  /* ================================================================
     In-app browser escape logic
     - Android:    intent:// URL with Chrome package + fallback
     - iOS 17+:   x-safari-https:// scheme opens Safari directly
     - iOS < 17:  manual instructions only (no programmatic escape)
     ================================================================ */
  var iab = window.__IAB;
  if (iab) {
    var btn = document.getElementById("iab-go");
    var label = document.getElementById("iab-label");
    var originalLabel = label ? label.textContent : "";
    var manualTimer = null;
    var leftPage = false;

    function showManual() {
      btn.setAttribute("data-state", "manual");
      if (label) {
        label.textContent = btn.getAttribute("data-manual") || "";
      }
    }

    function tryEscape() {
      try {
        var p = new URL(window.location.href);
        p.searchParams.set("escaped", "true");
        var escapedUrl = p.toString();
        if (iab.android) {
          window.location.href = "intent://" + p.host + p.pathname + p.search
            + "#Intent;scheme=" + p.protocol.replace(":", "")
            + ";package=com.android.chrome"
            + ";S.browser_fallback_url=" + encodeURIComponent(escapedUrl)
            + ";end";
        } else if (iab.ios && iab.iosVersion >= 17) {
          window.location.href = "x-safari-https://" + p.host + p.pathname + p.search;
        }
      } catch (e) {}
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) leftPage = true;
    });

    btn.addEventListener("click", function () {
      tryEscape();
      if (!manualTimer) {
        manualTimer = setTimeout(function () {
          if (!leftPage) showManual();
        }, 1500);
      }
    });

    if (iab.manualOnly) {
      showManual();
    } else if (iab.autoEscape) {
      tryEscape();
      manualTimer = setTimeout(function () {
        if (!leftPage) showManual();
      }, 15000);
    }
  }

  /* ================================================================
     Age gate continue button
     ================================================================ */
  var ageBtn = document.getElementById("continue");
  var ageLabel = ageBtn ? ageBtn.querySelector(".label") : null;

  function reset() {
    if (!ageBtn || !ageLabel) return;
    ageBtn.disabled = false;
    ageBtn.classList.remove("loading");
    ageBtn.removeAttribute("aria-busy");
    ageLabel.textContent = "Continue (18+)";
  }

  if (document.documentElement.hasAttribute("data-auto") && ageBtn && ageLabel) {
    ageBtn.disabled = true;
    ageBtn.classList.add("loading");
    ageBtn.setAttribute("aria-busy", "true");
    ageLabel.textContent = "Redirecting\\u2026";
    fetch("/api/go", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ p: location.pathname })
    })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (d && d.r) {
        location.replace("https://" + atob(d.r));
      } else { reset(); }
    })
    .catch(function () { reset(); });
  }

  if (ageBtn) {
    ageBtn.addEventListener("click", function () {
      if (ageBtn.disabled) return;
      ageBtn.disabled = true;
      ageBtn.classList.add("loading");
      ageBtn.setAttribute("aria-busy", "true");
      if (ageLabel) ageLabel.textContent = "Please wait\\u2026";

      fetch("/api/go", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ p: location.pathname })
      })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.r) {
          var target = "https://" + atob(d.r);
          setTimeout(function () { location.href = target; }, 2500);
        } else {
          reset();
        }
      })
      .catch(function () { reset(); });
    });
  }

  window.addEventListener("pageshow", function (e) {
    if (e.persisted) reset();
  });
})();
</script>
</body>
</html>`;
exports.renderAgeGate = renderAgeGate;
//# sourceMappingURL=ageGate.js.map