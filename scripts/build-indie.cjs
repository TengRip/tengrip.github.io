// 用 indie/works.json 產生作品牆網頁（indie/index.html）
// 之後收新作品：在 works.json 加一筆 → 執行 node scripts/build-indie.cjs
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const works = JSON.parse(fs.readFileSync(path.join(root, 'indie/works.json'), 'utf8'));

// 把特殊符號轉掉，避免別人給的文字弄壞網頁
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// 資料有缺或網址不對就直接停下來，不要產生壞掉的頁面
const slugs = new Set();
for (const w of works) {
  for (const key of ['slug', 'name', 'developer', 'category', 'summary', 'icon', 'added']) {
    if (!w[key]) throw new Error(`${w.slug || w.name}：缺少 ${key}`);
  }
  if (slugs.has(w.slug)) throw new Error(`slug 重複：${w.slug}`);
  slugs.add(w.slug);
  // 還沒上架的作品要寫 status（例如「即將推出」），才可以沒有下載連結
  if (!w.ios && !w.android && !w.web && !w.status) throw new Error(`${w.slug}：商店連結或網頁版網址至少要有一個`);
  for (const key of ['ios', 'android', 'web', 'threads']) {
    if (w[key] && !w[key].startsWith('https://')) throw new Error(`${w.slug}：${key} 要用 https:// 開頭`);
  }
  // 影片只收 YouTube，避免別人塞奇怪的網址
  if (w.video && !/^https:\/\/(youtu\.be\/|(www\.)?youtube\.com\/)/.test(w.video)) throw new Error(`${w.slug}：影片只收 YouTube 連結`);
  if (w.banner && (!w.banner.startsWith('/') || !fs.existsSync(path.join(root, w.banner)))) throw new Error(`${w.slug}：找不到橫幅 ${w.banner}`);
  if (!w.icon.startsWith('/') || !fs.existsSync(path.join(root, w.icon))) throw new Error(`${w.slug}：找不到圖示 ${w.icon}`);
}

const submitText = `作品名稱：
一句話介紹：
分類（工具／生活／遊戲／影像／其他）：
App Store 連結：
Google Play 連結：
網頁版網址：
展示影片（YouTube 連結，可不填）：
開發者名稱：
Threads 帳號（可不填）：
圖示：（請用附件附上，正方形）

我是這個作品的作者（或團隊成員），同意刊登在作品牆。`;
// 按「用 Email 投稿」時，主旨和內文會自動帶好
const mailto = `mailto:ripteng@gmail.com?subject=${encodeURIComponent('【作品投稿】')}&body=${encodeURIComponent(submitText.replace(/\n/g, '\r\n'))}`;

const link = (href, text) => (href ? `<a class="store-badge" href="${esc(href)}" target="_blank" rel="noopener">${text}</a>` : '');
const categories = [...new Set(works.map((w) => w.category))];

const cards = works.map((w) => `<li class="work${w.featured ? ' featured' : ''}" id="${esc(w.slug)}" data-category="${esc(w.category)}">
${w.banner ? `<img class="work-banner" src="${esc(w.banner)}" alt="" width="1024" height="500">
` : ''}<img class="work-icon" src="${esc(w.icon)}" alt="" width="72" height="72" loading="lazy">
<div class="work-body">
${w.featured || w.status ? `<p class="work-tags">${w.featured ? '<span class="tag-main">主推</span>' : ''}${w.status ? `<span>${esc(w.status)}</span>` : ''}</p>\n` : ''}<h2>${esc(w.name)}</h2>
<p class="work-meta">${esc(w.category)} · ${esc(w.developer)}${w.own ? ' · <strong>站長自己的作品</strong>' : ''}</p>
<p class="work-summary">${esc(w.summary)}</p>
<div class="work-links">${w.video ? `<a class="video-link" href="${esc(w.video)}" target="_blank" rel="noopener" aria-label="看 ${esc(w.name)} 的影片（YouTube）">▶ 看影片</a>` : ''}${link(w.android, 'Google Play')}${link(w.ios, 'App Store')}${link(w.web, '打開網頁版')}${link(w.threads, 'Threads')}${w.page ? `<a class="detail-link" href="${esc(w.page)}">了解更多 →</a>` : ''}</div>
</div>
</li>`).join('\n');

const title = '台灣獨立開發者作品牆｜MaxTeng';
const description = '台灣獨立開發者的 App、網頁遊戲和小工具，歡迎投稿。';
const updated = works.map((w) => w.added).sort().at(-1);

const html = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#5fa97f">
<link rel="canonical" href="https://tengrip.github.io/indie/">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700;800&family=Noto+Serif+TC:wght@700&display=swap" rel="stylesheet">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="https://tengrip.github.io/indie/">
<meta property="og:image" content="https://tengrip.github.io/assets/og-cover.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/site.css">
<link rel="stylesheet" href="/indie/indie.css">
</head>
<body>
<div class="awning" aria-hidden="true"></div>
<div class="wrap">
<a class="skip-link" href="#top">跳到主要內容</a>
<header class="site-header">
<a class="brand" href="/" aria-label="MaxTeng 首頁">Max<span class="brand-mark">Teng</span></a>
<nav class="indie-nav" aria-label="主要導覽"><a href="/">回到首頁</a></nav>
</header>
<main id="top" tabindex="-1">
<div class="section-heading">
<div>
<p class="section-kicker">台灣 · 獨立開發</p>
<h1>獨立開發者作品牆</h1>
</div>
<p class="section-description">台灣獨立開發者的作品，歡迎投稿。最後更新：${esc(updated)}</p>
</div>
<div class="work-filter" role="group" aria-label="依分類篩選" hidden>
<button type="button" data-filter="" aria-pressed="true">全部</button>
${categories.map((c) => `<button type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('\n')}
</div>
<ul class="work-list">
${cards}
</ul>
<aside class="support-note" id="submit">
<h3>怎麼被收錄？</h3>
<ul>
<li>你做的 App、網頁遊戲或小工具都歡迎，免費。</li>
<li>把下面的範例填好寄給我就行；刪掉沒有的項目沒關係。</li>
<li>我會做基本檢查，每週最多收 2 款，不保證收錄。</li>
<li>不交換好評、不保證排名。要下架，用投稿的信箱來信，收到就移除。</li>
</ul>
<pre class="submit-template" id="submit-template">${esc(submitText)}</pre>
<div class="submit-actions">
<button type="button" class="copy-template" hidden>一鍵複製範例</button>
<a href="${esc(mailto)}">用 Email 投稿 ↗</a>
</div>
<p class="copy-status" role="status"></p>
<p>收件信箱：ripteng@gmail.com（主旨請保留「作品投稿」四個字）</p>
<p>作品由各開發者自行提供與維護，下載和使用前請自己留意。</p>
</aside>
</main>
<footer>
<span>© 2027 MaxTeng</span>
<a href="/">回到首頁</a>
<a href="mailto:ripteng@gmail.com">聯絡我</a>
</footer>
</div>
<script src="/indie/indie.js" defer></script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'indie/index.html'), html);
console.log(`已產生 indie/index.html，共 ${works.length} 款`);
