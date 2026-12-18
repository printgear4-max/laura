"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderBlocked = void 0;
const renderBlocked = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Content Not Accessible</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;background:#f5f6f8;color:#1f2733;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}
.box{max-width:480px;width:100%;background:#fff;border-radius:14px;padding:44px 34px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.06)}
h1{font-size:22px;font-weight:700;margin-bottom:14px}
p{font-size:14px;line-height:1.7;color:#6b7280;margin-bottom:10px}
</style>
</head>
<body>
<div class="box">
<h1>Content Not Accessible</h1>
<p>We're sorry, but the content you're looking for is currently not accessible. This could be due to the content being removed or temporarily unavailable.</p>
<p>Please check back later or verify the link with the content creator.</p>
</div>
</body>
</html>`;
exports.renderBlocked = renderBlocked;
//# sourceMappingURL=blocked.js.map