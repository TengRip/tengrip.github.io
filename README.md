# tengrip.github.io — MaxTeng 開發者首頁

> 獨立開發者 RIP（MaxTeng）的品牌首頁，列出所有 App 的 Android／iOS 上架卡片，同時放 `app-ads.txt`（AdMob 驗證用）與各 App 的隱私政策頁。

**線上網址：** https://tengrip.github.io
**GitHub repo：** `TengRip/tengrip.github.io`（公開，預設分支 `main`）
**版次：** v8.5（作品牆影片按鈕＋主推留句話）
**日期：** 2027-01-01（台北時間）
**狀態：** 已上架 27 張 App 卡片、即將推出 0 張（區塊已移除）、網站作品 12 張

---

## 2027-01-01 v8.5：作品牆影片按鈕＋主推留句話

- `works.json` 新增可選欄位：`video`（只收 YouTube）、`banner`、`featured`、`status`（有寫就可以沒有下載連結）。
- 留句話放最上面標「主推・即將推出」，還在封測，不放商店連結；公開上架後補連結並拿掉 `status`。
- 投稿範例加「展示影片」一行。
- 驗過：320／390／1280 寬無溢出、沒有破圖、分類篩選、`npm test` 9/9；沒驗：真手機、Safari。

---

## 2027-01-01 v8.4：獨立開發者作品牆 `/indie/`

- 資料在 `indie/works.json`，改完執行 `node scripts/build-indie.cjs` 重新產生 `indie/index.html`（不要手改 html）。開張先放自己的 Talklo／缸好／Alleylo。
- 1/1 改為開放投稿（Email，主旨含「作品投稿」），頁面有一鍵複製範例；每週最多收 2 款；支援 `web` 網頁版連結。
- 收錄同意紀錄**不要**放進這個公開 repo。
- 首頁選單加入口（四語）、`sitemap.xml` 加 `/indie/`。作品牆頁本身只有繁體中文。
- 驗過：320／390／1280 寬無溢出、分類篩選、站內與商店連結 200、`npm test` 9/9；沒驗：真手機、Safari。

---

## 2026-12-29 Preplo 隱私權政策更正

- 四語補上購買服務 RevenueCat；更正廣告位置說明（情境頁最下方也有廣告）；更新日期改 12/29。

## 2026-12-28 v8.3：App 圖示與名稱可以點

- 首頁 27 張 App 卡的紙盒圖示與名稱原本只有滑過效果、點了沒反應，改成連結：有產品頁的進產品頁，沒有的進商店（iPhone／iPad 進 App Store，其他進 Google Play）。
- 巷貓隱私頁在手機會左右晃（長網址沒換行）已修；網站地圖補 `privacy/polylo/`。
- 盤點：Google Play 公開 26 支、App Store 公開 22 支，首頁都有，沒有漏的。
- 測試新增一項：每張卡的圖示與名稱都點得到、網址正確。

## 2026-12-20 v8.1：缸好、Alleylo 補 Google Play 按鈕

- 兩支 Android 正式版已公開（商店頁 200、標題正確）：首頁卡片與 `apps/scooplo/`、`apps/alleylo/` 加 Google Play 按鈕；測試同步（兩支產品頁改為 2 個商店連結）；`npm test` 8/8。

## 2026-12-06 v8.0：柑仔店貨架改版

- 外觀全換：薄荷綠磁磚牆、雨遮、櫥窗主視覺（吊招牌＋公告紙＋收銀台）、紙條區塊標題、分類吊牌、木貨架＋紙盒（真實圖示）＋價目牌、印章式商店徽章（紅圓＝App Store、綠方＝Google Play、灰藍虛線＝審核中）、Web 工具便條、洗石子關於區。素材 Codex 生圖、`assets/shop/`（WebP 608 KB，首頁實際只載一張主場景）；文字全為 HTML，四語照舊。
- 精選換成 Talklo／缸好／Alleylo；新增產品頁 `apps/talklo/`、`apps/alleylo/`（四語；Talklo 文案不提真人/deepfake），sitemap 同步；Talklo、Alleylo 卡片加「了解產品」。
- 修舊 bug：缸好產品頁 meta description 顯示 undefined（缺 `scooploSummary`）。
- og-cover 重新合成、favicon 改 `favicon-32.png`、apple-touch-icon 換新；隱私頁與 app-ads.txt 未動。
- 測試：精選跳轉改測 Talklo、產品頁測試擴到 6 頁並檢查描述非 undefined；`npm test` 8/8。改版計畫與 Codex 交接單在 repo 外 `D:\Claude Code Project	engrip-site-redesign\`。

## 2026-12-06 v7.4：新增缸好 Tank You 卡片與產品介紹頁

- 缸好 iOS 1.0 已過審上架（asc：READY_FOR_SALE；`apps.apple.com/tw/app/id6842832956` 回 200；買斷包 scooplo_supporter APPROVED）。Android 還在封閉測試（Play 頁 404），照 Alleylo 慣例不放 Google Play 徽章。
- 已上架區新增 `#scooplo` 卡片（寵物＋遊戲分類、App Store 徽章、了解產品、隱私政策），`name40` 四語名稱（ありがとウオ／고마워항 沿用 iOS 在地名）。
- 一起上線 12/4 做好的產品介紹頁 `apps/scooplo/`（c303d60），「即將推出」徽章改成 App Store 真連結。
- 數字同步：App 26→27、作品 38→39，測試同步，`npm test` 8/8。

## 2026-12-03 v7.3：新增 Alleylo 卡片、Polylo 換 App Store 連結、Scriblo 搬進已上架

- 盤點方式：iTunes lookup 列出開發者帳號所有公開 iOS App（21 支）、curl 逐一查 Play 公開頁，跟首頁卡片比對。
- **Alleylo 新增卡片**（寵物＋遊戲分類）：iOS 1.0 於 2026-11-30 公開（id6840238135）放 App Store 真連結；Android 仍在封測、Play 頁 404，比照 Readlo/Tracklo 不放 Play 徽章。icon 由 Alleylo/store/app-icon.png 以 ffmpeg 縮 180×180。`site.js` 四語新增 `name39`。
- **Polylo**：iOS 1.0.29 已於 2026-11-20 公開（id6826540918），「App Store 審核中」換成真連結。
- **Scriblo 搬進已上架**：Android 已公開（Play 頁 200）；iOS 1.0 在 ASC 仍是 `REJECTED`，依 10/14 規則標「App Store 審核中」。「即將推出」區已無作品，整段移除（`upcoming*` 翻譯字串與 `.app-coming` 樣式保留，之後有新作品可再放回）。
- 已上架 24 → 26、`#result-count` 36 → 38；`tests/site.test.cjs` 數字同步，原本檢查即將推出徽章的斷言改為檢查 Scriblo 的審核中徽章；`npm test` 8 項全過，本機截圖確認卡片正常。

## 2026-11-09 v7.2：新增 Polylo 卡片、Scriblo Android 改審核中

- **Polylo 新增「已上架」卡片**（生活工具分類）：Android 正式版 1.0.29(31) 已公開（Play 頁 curl 200、標題「Polylo：影片跟讀・單字・AI會話」）放 Google Play 真連結；iOS 1.0.29 為 `WAITING_FOR_REVIEW`、`asc apps public view` 查無公開頁，依規則放 `store-badge pending`「App Store 審核中」。icon 由 Polylo iOS AppIcon 1024 以 ffmpeg 縮 180×180。`site.js` 四語新增 `name38`。
- **Scriblo**（即將推出）：Android 正式版 1.0.0(22) 已送 Google 審核、Play 頁仍 404，徽章由「Android 測試中」改「Android 審核中」（`site.js` 四語新增 `androidReview`）；iOS 維持「iOS 審核中」。
- 已上架 23 → 24、`#result-count` 35 → 36，`tests/site.test.cjs` 數字同步；`npm test` 8 項全過，本機截圖確認卡片正常。

## 2026-11-09 v7.1：Spendlo 補 Google Play 徽章

- Spendlo Android 正式版已公開（Play 頁 curl 200、標題「Spendlo：日韓購物退稅助手」），卡片 `data-platform` 改 `android ios`，新增 Google Play 徽章（放 App Store 前面，跟其他雙平台卡一致）
- 卡片總數不變（已上架 23 張），不用改 `data-count` 與測試數字

## 2026-10-31 v7.0：Talklo 隱私政策補統計用途、服務條款退款說明補 App Store

- `privacy/talklo/index.html` 隱私政策「資料儲存」段新增：以裝置識別碼對應的生成次數、點數使用與購買紀錄做彙總統計（例如完成第一支影片的比例），用於改善產品功能與定價；不用於廣告、不提供第三方、不含照片影片稿子內容。最後更新日改 10/31。
- 同頁服務條款「點數與計費說明」：退款原本只寫依 Google Play，改為「依購買時使用的 App Store 或 Google Play 之退款政策」（iOS 使用者適用）。條款最後更新日由 6/23 改 10/31。
- 對應 Talklo 1.3.0 送審前三層揭露同步：ASC 隱私標籤同日補「分析」用途與「產品互動」。

## 2026-10-30 v6.9：Talklo 隱私政策——裝置識別碼改為同一台手機重灌可找回

- `privacy/talklo/index.html`：「收集的資料」裝置識別碼說明改為 iOS 隨機產生並存於系統鑰匙圈、Android 由 ANDROID_ID 單向雜湊產生（伺服器不收原始 ID），用途為對應點數與防止重複領免費點數、不用於廣告；1.3.0 起同一台手機重裝會取回同一識別碼，換手機或恢復原廠設定才會變。「請注意」段同步改寫（重裝後可在設定頁再看到識別碼）。最後更新日期改 10/30。
- 對應 Talklo App 1.3.0+26 第 2 階段（穩定裝置識別碼）。App Store 隱私標籤與 Play 資料安全性的資料類型與用途不變，不需修改。

## 2026-10-30 v6.8：Spendlo 隱私政策補 1.3.0 統計、入帳提醒與匯出

- `privacy/spendlo/index.html` 第 3 節（中英文）：proxy 依月份保存各安裝識別碼的辨識成功次數（不含照片或收據內容），用於統計免費額度使用情形，每個月份約 400 天後自動刪除。
- 第 6、7 節：Pro 開放預計入帳日提醒與匯出旅程紀錄；預計入帳日提醒標明為 Pro 功能。第 8 節新增：匯出的文字摘要／CSV 只在裝置上產生，由使用者透過系統分享面板傳送。最後更新日期改 10/30。
- 對應 Spendlo App 1.3.0+18（commit `8fea92d`）；proxy 統計須在本頁上線後才部署。

## 2026-10-24 v6.7：Polylo 隱私政策補橫幅廣告

- `privacy/polylo/index.html` 第 7 節（中英文）：免費版首頁與列表底部有 AdMob 橫幅廣告（練習畫面不顯示）；獎勵廣告可換音訊分鐘或對話輪數；Pro 或單字本永久版不顯示橫幅。最後更新日期改 10/24。
- 對應 Polylo App 1.0.23+25。

## 2026-10-23 v6.6：Polylo 隱私政策補「如何要求刪除資料」

- `privacy/polylo/index.html` 第 9 節後新增 `#delete`（中文）與 `#delete-en`（英文）：寫信到 ripteng@gmail.com、30 天內回覆、會刪哪些資料（Upstash 雜湊識別碼與用量計數，本來就約 40 天自動到期）、哪些不在範圍（AI 服務商、AdMob、商店與 RevenueCat）。
- 原因：Google Play「資料安全性」的刪除資料網址必須列出要求步驟與刪除範圍。Play Console 填 https://tengrip.github.io/privacy/polylo/#delete 。

## 2026-10-23 v6.5：Polylo 隱私政策

- **新增：** `privacy/polylo/index.html`，網址 https://tengrip.github.io/privacy/polylo/ 。Polylo（外語學習：單字、影片跟讀、AI 對話，開發中未上架）付費頁、設定頁、AI 同意畫面會連到這裡。
- **內容依實際程式：** 本機保存學習資料、AI 對話不存檔；麥克風只在按錄音時使用；字幕語音轉文字 Groq（備援 OpenAI）、翻譯與對話 OpenAI（備援 Gemini），經 Vercel 上的 shadowlo-ai-proxy；安裝識別碼與用量計數雜湊後存 Upstash 約 40 天、IP 雜湊約 2 天；Pro 帶 RevenueCat 匿名編號驗證（快取約 10 分鐘）；每日影片從 Cloudflare R2（lessons.maxteng.org）下載、AI 生成；AdMob 獎勵廣告；使用條款連 Apple 標準 EULA。
- 沒有新增首頁卡片（兩平台都還沒送審，依卡片規則不放）。

## 2026-10-23 v6.4：Alleylo 場景開放設定檔

- **新增：** `config/alleylo/unlocks.json`，網址 https://tengrip.github.io/config/alleylo/unlocks.json 。Alleylo（流浪貓 TNR 遊戲，開發中）App 啟動時讀這個檔，決定哪些場景要開放。
- **欄位：** `installs`＝Google Play＋App Store 累計下載量（RIP 手動更新）；`forceUnlocked`＝提前開放的場景 id 清單；`updatedAt`＝更新時間；`_note` 只是說明，App 不讀。
- **怎麼更新：** 改 `installs` 數字和 `updatedAt`，commit＋push 即可，約 1～10 分鐘生效（GitHub Pages 快取）。App 讀不到時會沿用上次存的值。
- 沒有改首頁卡片、隱私政策或其他頁面。

## 2026-10-22 v6.3：Spendlo 1.2.0 隱私政策與送審同步

- **範圍：** `privacy/spendlo/index.html`；網址維持 https://tengrip.github.io/privacy/spendlo/ 。本次沒有調整作品卡片、商店連結或 App 上架徽章。
- **廣告揭露：** 移除「不含任何廣告 SDK」的過時敘述，明確說明免費版使用 Google AdMob、可能處理的網路／裝置／互動／診斷資料、iOS ATT 與未授權時無法取得 IDFA；Pro 移除 App 內廣告顯示。
- **AI 與用量：** 依後端實際程式補 Google Gemini 主服務、OpenAI 備援、照片／購買國家／顯示語言上傳；安裝識別碼及 IP 透過 Upstash 用於用量限制，限流計數最後更新後約 25 小時到期；補託管及第三方政策連結。
- **App 新資料：** 旅程、收據、業者、登記狀態、退款編號／入口、預計入帳日及實收記錄保存在本機；不自動向業者代辦、查銀行或領款。說明外部網址、作業系統相機／相片授權、Pro 商店交易、本機通知、刪除與備份的界線。
- **語言與日期：** 完整繁中政策加英文摘要；未宣稱已完成四語全文。政策頁標示最後更新日為 2026-10-21（準備日期），實際 commit、推送與部署確認發生於 2026-10-22。
- **來源與發佈：** [`0af1bd7`](https://github.com/TengRip/tengrip.github.io/commit/0af1bd7c1c47cf92b4d029672b192c6a5bcce853)（08:01）及 [`ff3aa06`](https://github.com/TengRip/tengrip.github.io/commit/ff3aa060d1a96af4121722a5859807133a5ca4e8)（08:03）已推送 `main`。GitHub Pages build/deployment `39697389095` 成功；公開政策及列出的 Gemini、Upstash、Vercel 政策連結均讀回 HTTP 200。
- **對應 App：** Spendlo 1.2.0（build 16）於 2026-10-22 08:08 提交 Apple，當次讀回 WAITING_FOR_REVIEW、核准後自動上架。這是新版本送審紀錄，不據此改成已過審；App Privacy 完整發布狀態無法由公開 API 核實。
- **關聯網站：** 日本退稅通 0.15.0 已於 2026-10-21 部署 READY；新增三語退款業者指南、逐筆費用與憑證淨額。此站僅託管 Spendlo 的公開政策與原有開發者入口。

完整改動與驗證紀錄：[Spendlo README](https://github.com/TengRip/Spendlo/blob/master/README.md)、[日本退稅通 README](https://github.com/TengRip/jp-tax-refund/blob/master/README.md)。本次 README 將已完成的政策改動補列為 v6.3，不改 App 的 1.2.0+16 或退稅網站的 0.15.0 版號。

## 資料夾結構

```
tengrip.github.io/
├── index.html          # 首頁本體，App 卡片清單
├── app-ads.txt          # AdMob 驗證用，格式固定不要動
├── assets/icons/        # 各 App icon，統一裁成 180×180 png
├── privacy/{app}/       # 各 App 隱私政策頁（部分 App 仍用舊的獨立 repo，見下方說明）
└── config/{app}/        # App 啟動時讀的遠端設定（例如 Alleylo 的場景開放）
```

## 卡片規則（重要，之後新增/更新卡片前先看這段）

- **已上架**區：至少一個平台（Android 或 iOS）已經是「正式版／已通過審核公開可查」才能放進來，用 `apps public view` 或商店頁面實際打開確認，不要只憑記憶判斷。
  - 兩平台都上架 → `app app-dual` 樣式，`store-links` 放兩個真連結（Google Play + App Store）
  - 只有一個平台上架、另一個平台已送審 → 一樣 `app app-dual`，已上架那個放真連結，另一個放 `<span class="store-badge pending">App Store 審核中</span>`
  - 只有一個平台、且另一個平台完全沒有開發計畫或已放棄（如 Blackjack 因模擬賭博政策被拒且確定不重送）→ **一律用 `app app-dual` + `store-links` 單一徽章樣式**（Android 用「Google Play」、iOS 用「App Store」），跟雙平台卡片外觀一致；**不要**用整卡可點的 `<a class="app">` + 右側「→」箭頭樣式，那個樣式專門保留給「網站作品」區（非 App Store 商品）用（2026-08-26 v3.10 統一過，之前 Jotlo/Filelo/Cliplo/Blackjack 誤用了箭頭樣式）
- **即將推出**區：兩個平台都還沒上架，但至少一邊已經送審或在測試中，才值得放卡片。兩邊都完全沒開始動工的 App 不用勉強做卡片。
  - 橘色 `.badge`：Android 狀態，文字依實際情況寫（例如「Android 測試中」），不要固定套用「審核中」
  - 藍灰 `.ios-badge`：iOS「準備中」＝已完成開發但尚未送審；`.ios-badge.review`（多一個 `review` class）＝「iOS 審核中」＝已送出等 Apple 結果，兩者語意不同，別混用
- 每張卡片的四語說明（`desc-cycle`）順序固定：繁中 → 英文 → 日文 → 韓文；由首頁右上角的語言切換器顯示其中一種，不再自動輪播。全形句號 `。` 只用在日文/韓文結尾，繁中/英文用半形句點

## 查證方式（不要只憑 memory 判斷上架狀態）

```bash
# 列出 App Store Connect 全部 App
asc apps list --paginate --output table

# 查單一 App 的版本狀態（READY_FOR_DISTRIBUTION/READY_FOR_SALE 才可能是真上架，
# WAITING_FOR_REVIEW/IN_REVIEW 是送審中，REJECTED 要另外確認是否已放棄）
asc status --app <App ID> --include app,appstore --output json

# 再用公開頁面二次確認真的抓得到（版本狀態顯示已核准，不代表商店頁面已經公開）
asc apps public view --app <App ID> --country tw --output json
```

Android 正式版清單沒有對應的 CLI，直接跟 RIP 要 Google Play Console 首頁截圖最準確（「應用程式狀態」欄要顯示「正式版」）。

## 本地預覽與驗證

網站仍是 GitHub Pages 可直接託管的靜態 HTML，不需要建置步驟。

```bash
npm run preview
# http://127.0.0.1:8930

npm install
npx playwright install chromium
npm test
```

測試涵蓋作品數量、站內素材與連結、搜尋／分類／平台交集、空結果復原、精選錨點解除隱藏、四語內容與偏好保留、320／390／768／1440px 排版、手機選單、三個介紹頁、停用 JavaScript、減少動態效果與 sitemap。測試截圖寫入忽略的 `.artifacts/`。

## 新增作品時的維護方式

- 首頁卡片依然在 `index.html`，保留所有既有商店連結。卡片需有唯一 `id`、`data-platform`（如 `android ios`）與 `data-category`；Web 卡片使用 `data-platform="web"`。
- 共用樣式是 `assets/site.css`；四語文字與互動在 `assets/site.js` 的 `copy` 字典與事件處理。每個新增 `data-i18n` 鍵須同時補齊四語。輔助標籤、圖片替代文字與 placeholder 分別用 `data-i18n-aria-label`、`data-i18n-alt`、`data-i18n-placeholder`。
- 卡片四語短說明仍依繁中／英文／日文／韓文順序。名稱改用 `h3.app-name`，並透過 `data-i18n` 翻譯副標。腳本更新作品總數；HTML 的初始總數也要同步，保留無 JavaScript 的正確內容。
- 產品介紹在 `apps/roadguard/`、`apps/pixzap/`、`apps/snifflo/`。圖片採用既有 App 截圖並轉成 WebP；介面可能因版本或平台不同。收費只說明模式，不固定跨地區售價。
- 新增介紹頁或隱私頁後，同步 `sitemap.xml`。分享圖是 `assets/og-cover.png`（1200×630），網站圖示是 `favicon.svg` 與 `assets/apple-touch-icon.png`。
- 點卡片錨點或 Web 導覽時，程式會先清除會隱藏目標的篩選，再定位；調整篩選邏輯時必須保留此行為。
- 保持未經驗證的商店狀態原樣；本次沿用 v5.5 已記錄的使用者狀態標示要求。


---

## 待辦與觀察

### 2026-09-25：各 App 隱私權頁面目前只有繁體中文（不影響送審，長期建議補多語）→ 同日已完成，見 v4.5

- **現況**（實際抓網頁檢查）：`privacy/chowlo/`、`growlo/`、`oddlo/`、`petsoul/`、`sagelo/`、`trucelo/` 六頁 HTML `lang="zh-TW"`，內容皆為繁體中文，沒有其他語言也沒有語言切換（頁面裡的英文單字只是 AdMob、RevenueCat 等服務名稱）。ASC 各語系（繁中／英／日／韓）填的隱私政策網址是同一個中文頁面
- **評估**：不影響送審。Apple 要求的是 ASC 有隱私政策網址、App 內找得到，沒有強制每個語系都要翻譯；Oddlo、PetSoul 商店有英日韓語系卻同樣用中文頁面而順利過審。但**不是零風險**：極少數審核員會要求政策語言與介面語言一致；且 App 在 175 個國家或地區上架、有英日韓介面，非中文使用者讀不到政策內容，對有 AdMob 廣告（Chowlo／Oddlo／Sagelo／Trucelo）的 App 尤其敏感（歐盟等地區）
- **建議做法**（送審期間不動 ASC，網站改動不受審核影響）：同一網址加英文（可再加日韓）版本與語言切換，**網址不變、不必動 ASC 任何設定**。等 Growlo（13:31 送）與 Chowlo（14:47 送）審核有結果再排

## 版本紀錄

| 版次 | 日期 | 說明 |
|---|---|---|
| v8.2 | 2026-12-25 | Readlo、Tracklo 補 Google Play 按鈕；缸好、Alleylo、Readlo、Tracklo 的平台標記改成 Android＋iOS（原本用 Android 篩選會看不到）。 |
| v6.6 | 2026-10-23 | Polylo 隱私政策補 `#delete` 刪除資料步驟（Play 資料安全性刪除網址用）。 |
| v6.4 | 2026-10-23 | 新增 `config/alleylo/unlocks.json`：Alleylo 依下載量開放場景的遠端設定（installs、forceUnlocked、updatedAt）。未改首頁與隱私政策。 |
| v6.3 | 2026-10-22 | Spendlo 1.2.0 隱私政策同步：修正舊的無廣告宣稱，補 AdMob／ATT、Gemini 主服務／OpenAI 備援、安裝 ID／IP／Upstash 限流、本機退款紀錄／通知、內購、刪除與第三方政策連結，附英文摘要。0af1bd7、ff3aa06 已推送並部署；公開頁與政策連結 HTTP 200。補記 App 08:08 送審與退稅網站 0.15.0 部署關聯。 |
| v6.2 | 2026-10-18 | **Oddlo 整合版（老貓觀察＋多貓相處）iOS 1.2.1 上架後同步**：首頁 Oddlo 卡片四語介紹改寫；`privacy/oddlo/` 隱私政策四語改寫——拿掉「App 沒有輸入欄位」與 Sagelo/Trucelo 導流說法，改為說明貓咪名字／年齡／觀察紀錄／備註／地點只存手機、PDF 在手機產生且只在使用者按分享時傳出、可在 App 內刪除；服務條款功能清單補老貓觀察、多貓相處、PDF 摘要。兩份文件更新日改 2026-10-18。 |
| v6.1 | 2026-10-17 | **移除 Sagelo、Trucelo 卡片**（RIP 指示）。原因：Apple 10/17 維持 Sagelo 的 4.3 退件，兩支功能將併入 Oddlo（第一階段 Sagelo、第二階段 Trucelo），iOS 不再單獨送審。已上架 25 → 23、作品總數 37 → 35（首頁靜態數字與 `tests/site.test.cjs` 同步）。`privacy/sagelo/`、`privacy/trucelo/`、sitemap 對應網址與 icon **保留**：兩支 Android 仍在 Google Play 上架，商店頁需要隱私政策網址。`assets/site.js` 的 `name9`／`name10` 字串暫留未刪（已無元素引用）。`privacy/oddlo/` 的「系列內導流推薦 Trucelo、Sagelo」段落等 Oddlo 合併版上架時再改寫。 |
| v6.0 | 2026-10-15 | 同步 dec9b58 最新版，保留 25 個 App、12 個 Web 工具與既有商店連結；新增真實截圖精選卡、RoadGuard／PixZap／Snifflo 四語介紹頁、全作品搜尋與平台／用途交集篩選、空結果復原、篩選後錨點修正、手機選單與鍵盤操作、完整四語副標與狀態、產品支援／隱私入口、分享圖與 favicon、robots／sitemap、共用 CSS／JS 及瀏覽器整合測試。 |
| v5.5 | 2026-10-14 | 跟 v5.4（10/12 做好未 push）一起上線。**Google Play 轉正**：Oddlo／Chowlo／Growlo／Preplo／Sagelo／Trucelo 六支 Play 頁實測 200 且標題正確，四張「Google Play 審核中」換成真連結；**Sagelo、Trucelo 從「即將推出」搬進「已上架」**（Google Play 真連結＋`store-badge pending`「App Store 審核中」——iOS Sagelo 1.1.0 為 REJECTED、Trucelo 1.1.0 未送審，RIP 指示卡審一律標審核中）。**Scriblo** iOS（1.0 REJECTED）由「iOS 準備中」改 `ios-badge review`「iOS 審核中」。**Web 工具新增 2 張**：陸行快報（`chinanews.maxteng.org`）、VoxLab 聲音技術實驗室（`voxlab-six.vercel.app`）。Hero 已上架 23 → 25、Web 工具 10 → 12。公司內部系統（異常事件回報、事故輔導、值勤報到、技能檢定、ChronoTrace）依 RIP 指示不放。本機 http.server＋Playwright 桌機／375px 截圖核對，圖示全數載入、無橫向捲動。 |
| v5.4 | 2026-10-12 | 貓咪系列＋Preplo 六支 Android 已送 Google Play 正式版審核（RIP 告知），網頁同步：**新增「已上架」卡片 3 張**——Chowlo（寵物照護）、Growlo（寵物照護）、Preplo（生活工具），iOS 皆已上架（`apps.apple.com/tw/app/id6805944828`／`id6805945657`／`id6805942785` 實測 200），此前漏做卡片；Google Play 頁實測 404，先放 `store-badge pending`「Google Play 審核中」。**Oddlo** 卡片同樣補「Google Play 審核中」。**新增「即將推出」2 張**——Sagelo、Trucelo（iOS 未上架：Sagelo 1.1.0 為 REJECTED、Trucelo 1.1.0 未送審，依 v3.1 慣例標「iOS 準備中」；Android 標「Android 審核中」）。Hero 已上架數 20 → 23。icon 由各專案 iOS AppIcon 1024 以 PIL 縮 180×180（已目視確認非預設圖）。本機 `python -m http.server`＋Playwright 桌機／375px 截圖核對無跑版。**待辦**：六支 Play 頁轉 200 後，pending 換成真連結，Sagelo／Trucelo 搬進「已上架」。 |
| v5.3 | 2026-10-05 | Web 工具區新增卡片「Preplo 防災急救知識網站」（`https://preplo.maxteng.org`，🧯 圖示，四語輪播說明），Hero 統計「Web 工具」9 → 10。 |
| v5.2 | 2026-10-05 | Preplo 隱私政策（`privacy/preplo/`）四語版新增「內容更新」段：說明 App 連網時可能向 `preplo.maxteng.org` 下載內容更新包（情境／模擬題／避難包清單文字）、僅取得公開檔案不含個資、網站主機（Vercel）可能留存基本連線紀錄、驗證失敗則沿用內建內容；四語更新日改 2026-10-05（服務條款未動）。**依賴 Preplo 1.2.0 的內容更新機制**，網頁先於 App 上線無害。 |
| v5.1 | 2026-10-01 | Preplo 隱私政策／服務條款（`privacy/preplo/`）改為**繁中＋English＋日本語＋한국어四語版**，比照 Oddlo 頁的語言切換（`?lang=xx`、依瀏覽器語言自動選、記住上次選擇），網址不變。原因：Preplo App 與 ASC 商店文案已有中英日韓四語，但隱私政策只有繁中，英文商店頁連到中文政策。**內容新增**：「緊急電話按鈕與評分邀請」段（按鈕只開啟手機撥號畫面、不記錄通話；評分視窗由 Apple／Google 系統處理、不取得個人資料），服務條款服務說明補「緊急電話按鈕」；「資料來源」改為「以官方機關為主」對齊 App 商店文案的 P2 修正；更新日改 2026-10-01。**依賴 Preplo 1.1.1 的一鍵撥打與邀評功能**，網頁先於 App 上線無害（政策涵蓋未來行為）。 |
| v5.0 | 2026-09-30 | Web 工具區新增卡片「日本退稅通」（`https://jptax.maxteng.org`，💴 圖示，四語輪播說明），Hero 統計「Web 工具」8 → 9。 |
| v4.9 | 2026-09-27 | Talklo 隱私政策（`privacy/talklo/`）「資料儲存／資料刪除」改寫，網址不變、ASC 沒動。**修正不實說法**：舊文只寫「影片與點數餘額」，漏寫**照片**（程式碼 `uploads/`、`outputs/` 皆長期保存、無自動清理）；舊文寫「App 內可查看裝置識別碼」，但 App 1.1.x 沒有任何畫面顯示，且「刪除 App 即清除…對應關係」會讓人誤以為伺服器資料也被刪。新文列出**會刪除／會保留／保留期限**（照片影片紀錄無自動到期；購買交易紀錄為對帳保留）、申請方式（新版 App 1.2.0 起於設定頁按鈕帶入裝置 ID 寄信，備案附購買交易編號）、30 天內處理、解除安裝前先申請的提醒，並如實寫明「多段串接」合併影片（`{uuid}_merged.mp4`）未綁裝置 ID、需附影片連結才能刪的例外。**依賴 Talklo App 1.2.0+23 的設定頁裝置 ID／要求刪除按鈕**，需與該版本一同上架。此改動用於補齊 Google Play 資料安全性「刪除資料」題（原留空）。僅繁中版。 |
| v4.8 | 2026-09-25 | 新增 **Peeklo 公開隱私政策頁**（`privacy/peeklo/`，網址 `https://tengrip.github.io/privacy/peeklo/`，App 內「設定與隱私」已連結此網址，ASC 建立紀錄後可直接填入）。頁面初稿 2026-08-28 撰寫但一直未 commit／公開，這次照 Peeklo `1.2.4+8` 程式碼逐項核對後發佈。**修正 3 處不實**：AdMob（UMP 同意 → iOS 追蹤授權 → `MobileAds.initialize()`）與 RevenueCat（`Purchases.configure()`）都在 App **啟動時**於背景初始化，並非「選擇觀看廣告／購買才處理」，只有載入與顯示廣告才是使用者主動；另補暫存檔說明、更新日改 2026-09-25。核對屬實的項目：沒有內容上傳伺服器、沒有分析／崩潰回報 SDK、最多一份本機草稿與「刪除最近草稿」、廣告隱私選項。目前僅繁中＋英文摘要（Peeklo 商店目前只有繁中，等擴語系再補四語版）。**已知待查（尚未處理）**：iOS `PrivacyInfo.xcprivacy` 為 `NSPrivacyTracking=false`、未列收集資料類型，但 App 會顯示 ATT 並使用 AdMob，可能與 ASC 隱私問卷不一致；Peeklo 多數功能（語音留言、X 長按揭密、塗鴉、前後對比）尚未完成真機驗證，商店文案等驗證完再寫。 |
| v4.7 | 2026-09-25 | Talklo 隱私政策（`privacy/talklo/`）更新，網址不變、ASC 沒動：稿子的語音合成服務由「Microsoft Edge TTS」改列 **Google（Gemini）為主、Microsoft 為備援**（配合 Talklo 1.2.0 新語音引擎；App 內確認視窗的揭露文字同步改為同樣寫法）；補上原本漏寫的「翻譯成配音語言」開關（OpenAI 為主、無法使用時改由 Google Gemini，照 `talklo-ai-proxy` 的 `translate.js` 實際行為核對）；資料儲存段落的「不經過 Google」改為「不儲存在 Google」，避免跟新的揭露互相矛盾；隱私政策更新日改為 2026-09-25（服務條款日期不動）。僅繁中版（該頁原本就只有繁中，未擴大範圍）。**尚未 push＝尚未公開；建議在 Talklo 切換 Gemini 上線前先 push**，讓政策先於行為。 |
| v4.6 | 2026-09-25 | PetSoul 隱私政策／服務條款（`privacy/petsoul/`，繁中＋英日韓）內容改寫，網址不變。**修正不實說法**：舊文寫照片「分析後不另行儲存至我們的伺服器」，但程式碼（`pet_repository.dart`）確認照片、錄音、AI 心情圖都存在 Firebase Storage；並補上 Apple 登入、第三方 AI 明細（照片：Gemini／OpenAI；文字報告：Claude／OpenAI／Gemini；心情圖：OpenAI，寫實風會送原照片，皆經自家 Vercel proxy）、AdMob 獎勵廣告與 iOS ATT、RevenueCat、App 內「設定 → 刪除帳號」、條款補 App Store 計費與單次加購。更新日 2026-09-25。App 內隱私頁同步改寫（PetSoul repo commit 1978e8e，版號 1.0.6+37，**尚未打包送審**，等下次更新）。英日韓翻譯由 Claude 產生、未經母語者審閱。 |
| v4.5 | 2026-09-25 | 六個 App 隱私權頁面（`privacy/chowlo`、`growlo`、`oddlo`、`petsoul`、`sagelo`、`trucelo`）補上 English／日本語／한국어，**網址完全不變、ASC 沒動**。做法：同一個 `index.html` 內放四種語言區塊（繁中維持原文、預設語言），頁首加語言切換列；載入時依「`?lang=xx` → 上次選擇（localStorage）→ 瀏覽器語言」決定顯示語言，沒有 JavaScript 時（noscript）四種語言全部展開。隱私政策／服務條款兩個分頁各有四語版，共 133 句獨立句子，App 名稱、日期、粗體、連結、Support 信箱皆保留原樣。**翻譯由 Claude 產生，尚未經母語者審閱**。同時修正兩頁中文事實：**Growlo** 補上「成長冊（PDF）與播放」段落、完整版說明加入「成長冊完整匯出」、條款功能列表新增兩項（隱私／條款更新日 → 2026-09-25）；**Oddlo** 把「橫幅與插頁廣告」改成「橫幅廣告」（實際只有橫幅，更新日 → 2026-09-25）。PetSoul 隱私內容與現況有出入的部分已於 v4.6 處理。 |
| v4.4 | 2026-09-25 | 新增 Oddlo 卡片（貓咪行為觀察速查）到「已上架」：iOS 1.1.1 通過審核（`asc status` 為 `READY_FOR_DISTRIBUTION`、提交 `COMPLETE`；`apps.apple.com/tw/app/oddlo/id6805944419` 實測 200）。Google Play 商店頁實測 404（Android 尚未正式上架），所以是 iOS-only 單一 App Store 徽章，沿用 Warplo 的 `app app-dual` 單徽章寫法，分類「寵物照護」。icon 由 iOS AppIcon 1024 縮成 180×180（已目視確認非預設圖）。Hero 已上架數 19→20。 |
| v4.3 | 2026-09-24 | PetSoul iOS 通過 App Store 審核（`asc status` 為 `READY_FOR_DISTRIBUTION`、提交 `COMPLETE`；`apps.apple.com/tw/app/id6790455772` 實測回 200）。卡片右下角「iOS 審核中」徽章換成真實 App Store 連結，變成 Google Play＋App Store 雙平台。 |
| v4.1 | 2026-08-27 | Hero 繁中主標改為「把日常的不便與需求，化成好用的 App 與 Web 工具。」；加入 Noto Serif TC（Hero／章節標題）與 Noto Sans TC（內文／介面）字體組合，並調整中文字距與行高，提升品牌質感與可讀性。 |
| v4.0 | 2026-08-27 | 首頁重新定位為 MaxTeng 產品工作室：新增主導覽、Hero、精選作品、19 張 App 的四分類篩選、繁中／英文／日文／韓文說明切換、格狀網站作品區與介紹／聯絡區。保留所有既有商店與外部工具連結；同步補齊 title、description、canonical 與 Open Graph 基礎 SEO。 |
| v3.12 | 2026-08-26 | PlayShot Studio 新增 iOS App Store 尺寸支援（iPhone 6.9 吋＋iPad 13 吋），網站作品卡片文案從「Google Play 商店展示圖一鍵生成工具」改成平台中立的「Android／iOS 商店截圖一鍵生成工具」（四語言同步更新）。 |
| v3.11 | 2026-08-26 | 「網站作品」區的 PlayShot Studio 卡片連結從 `playshot-studio.vercel.app` 換成新接的自訂網域 `playshotstudio.maxteng.org`（該站已完成品牌重新設計＋GA4＋Search Console＋AdSense scaffold）。 |
| v3.10 | 2026-08-26 | RIP 要求外觀一致性：Android-only 4 張卡片（Jotlo/Filelo/Cliplo/Blackjack Trainer Pro）原本是整卡可點的 `<a class="app">` + 右側「→」箭頭樣式，改成跟其他卡片一樣的 `app app-dual` + `store-links` 單一「Google Play」徽章樣式。純視覺一致性調整，連結網址不變。 |
| v3.9 | 2026-08-26 | Snifflo iOS＋Android 皆已是正式版（`asc versions list` 確認 iOS `READY_FOR_DISTRIBUTION`，商店頁面 `apps.apple.com/tw/app/id6790632614` 與 Google Play `play.google.com/store/apps/details?id=com.maxteng.snifflo` 皆實測 200）。卡片從「即將推出」搬到「已上架」，用 `app app-dual` 樣式＋雙平台真連結。「即將推出」區只剩 Scriblo 一張。 |
| v3.8 | 2026-08-26 | Tracklo iOS 審核通過並發佈正式版（`asc versions list` 確認 `READY_FOR_DISTRIBUTION`，商店頁面 `apps.apple.com/tw/app/id6797240955` 實測 200）。卡片從「即將推出」搬到「已上架」，用 `app app-dual` 樣式＋單一 App Store 徽章（Android 正式版申請被 Google 打回，重跑 14 天封測中，暫無 Google Play 徽章）。 |
| v3.7 | 2026-08-26 | Readlo iOS 審核通過並發佈正式版（`asc versions list` 確認 `READY_FOR_SALE`／`READY_FOR_DISTRIBUTION`，商店頁面 `apps.apple.com/tw/app/id6798077578` 實測 200）。卡片從「即將推出」搬到「已上架」，用 `app app-dual` 樣式＋單一 App Store 徽章（Android 正式版存取權申請被 Google 打回，尚在重跑 14 天封測，暫無 Google Play 徽章可放）。 |
| v3.6 | 2026-08-26 | RIP 確認後再拿掉 Dobby Blog 卡片，「網站作品」區剩 8 張：貓知道、RoadGuard 網頁版、SlimDrop、Living Portrait、Ticklo／Cheatlo／Cliplo 網頁版、PlayShot Studio。 |
| v3.5 | 2026-08-26 | RIP 確認後拿掉 ChronoTrace、iPAS 練習工具、AvatarPal 三張卡片（先不對外展示），「網站作品」區剩 9 張：貓知道、RoadGuard 網頁版、SlimDrop、Living Portrait、Ticklo／Cheatlo／Cliplo 網頁版、Dobby Blog、PlayShot Studio。 |
| v3.4 | 2026-08-26 | **新增「網站作品」分區**：在既有 App 卡片（已上架／即將推出）下方新增 12 張網站作品卡片（貓知道、RoadGuard 網頁版、SlimDrop、Living Portrait、Ticklo／Cheatlo／Cliplo 網頁版、Dobby Blog、PlayShot Studio、ChronoTrace、iPAS 練習工具、AvatarPal），沿用 `.app` 卡片結構＋四語輪播說明，圖示改用 emoji 方塊（新增 `.site-icon` class）取代 App icon 圖檔，避免另外準備圖片素材。刻意不收錄：貓空纜車調度系統／事故輔導改善 AI 助理（幫特定單位做的內部系統，公開曝光有職場疑慮）、小放電（朋友接案站，內容尚未補齊）、app-radar／PAO Wizard（RIP 自用內部工具非作品展示）。改完用本地 `python -m http.server`＋瀏覽器截圖核對排版無跑版。 |
| v3.3 | 2026-08-20 | PixZap iOS 審核通過並發佈正式版（`asc status` 確認 `READY_FOR_DISTRIBUTION`）。把 `store-links` 裡的 `<span class="store-badge pending">App Store 審核中</span>` 換成真連結 `apps.apple.com/tw/app/id6796897369`，變成雙平台真連結卡片。順帶更新 PetSoul：今天稍早重新送審後狀態已變成 `WAITING_FOR_REVIEW`，卡片文字從「iOS 準備中」改成「iOS 審核中」（沿用 pending 樣式，只換文字，站上還沒有真連結可放）。 |
| v3.2 | 2026-08-16 | Chronlo iOS 審核通過並發佈正式版（`asc status` 確認 `READY_FOR_DISTRIBUTION`，商店頁面 `apps.apple.com/tw/app/id6790975397` 實測 200）。卡片本來就在「已上架」區塊（Android 已是正式版），這次只是把 `store-links` 裡的 `<span class="store-badge pending">App Store 審核中</span>` 換成真連結，變成跟 Ticklo/RoadGuard 一樣的雙平台真連結卡片。 |
| v3.1 | 2026-08-14 | **再次用 asc CLI 全站 17 支 App 逐一查證＋RIP 提供 Google Play Console 截圖（14 支 Android 正式版）大整理**。**查出重要落差**：Warplo iOS 其實已通過審核上架（`READY_FOR_DISTRIBUTION`，商店頁面可打開），從「即將推出」搬到「已上架」（單一 App Store 徽章，無 Android 計畫）；Ticklo、Talklo、Cheatlo、Memorlo 的 Android 版其實都已轉正式版，四張卡片補上 Google Play 徽章變成雙平台。**發現 5 支 App 的 iOS 最新版本從送審中變成 `REJECTED`**（PetSoul、Snifflo、Readlo、Tracklo、Scriblo），商店頁面目前都無法公開存取，卡片上原本寫「App Store 審核中」／`.ios-badge.review` 的徽章已過時，改回「iOS 準備中」/預設 `.ios-badge`（RIP 確認用這個文字，不特別強調曾被拒過）。其餘 RoadGuard、SnapPuzzle、Singlo、PixZap、Chronlo、Spendlo、Jotlo、Filelo、Cliplo、Blackjack 核對後現況與網頁一致未變動。改完用本地 `python -m http.server`＋Playwright 截圖核對排版無跑版。 |
| v3.0 | 2026-08-08 | **全站用 asc CLI 逐一查證後大整理**：RIP 反映卡片標籤不一致、很多 App 沒做卡片，並提供 Google Play Console 首頁截圖列出當下 10 支 Android 正式版 App。用 `asc apps list --paginate` 抓出 ASC 全部 17 支 App，逐一 `asc status`＋`asc apps public view` 查證版本狀態與公開可查性，不沿用已過期的 memory 記錄。**查出兩個站上沒更新到的落差**：Cheatlo、Memorlo 其實 iOS 早已通過審核上架，但站上還放在「即將推出」，已搬移至「已上架」。**修正三個錯誤/缺漏**：Blackjack Trainer Pro iOS 狀態其實是 `REJECTED`（模擬賭博政策退件已確定放棄，不會再送審），移除卡片上錯誤的「App Store 審核中」徽章，改回純 Google Play 單卡；Singlo 漏放 Google Play 徽章（Android 明明已是正式版），補上；PixZap、PetSoul 的 iOS 其實都已送審（`IN_REVIEW`／`WAITING_FOR_REVIEW`），原本卡片完全沒標示，補上「App Store 審核中」徽章。**新增 4 張卡片**（即將推出）：Scriblo、Readlo、Tracklo（Android 封測中）、Warplo（無 Android 計畫，只放 iOS 徽章），icon 從各專案 `assets/store/icon_512x512.png` 或 iOS `AppIcon.appiconset` 用 Python PIL 縮成 180×180。**重新定義徽章語意**：「iOS 準備中」（尚未送審）vs「iOS 審核中」（已送審，沿用原本就存在但沒被用過的 `.ios-badge.review` CSS class）明確區分開，之前兩者混用；「即將推出」區 Android 徽章文字改成描述實際狀態（如「Android 測試中」），不再固定寫「審核中」。改完用本地 `python -m http.server`＋Playwright 截圖核對排版無跑版。同步更新 [[project_pixzap]]／[[project_vitalo]]／[[project_memorlo]] 三份過期的 memory 記錄。 |
| v2.5 | 2026-07-25～07-27 | Talklo（iOS 正式上架，App Store-only 單徽章卡片）、Singlo（iOS 審核通過先標示「即將上架」，確認 `READY_FOR_SALE` 且商店頁面可正常打開後才移入已上架）陸續補齊；Ticklo/Spendlo 卡片曾漏寫 `app app-dual` 完整 class 導致跑版，已修復（之後新增卡片養成跟既有卡片對照 class 的習慣）。 |
| v2.1 | 2026-07-23 | Ticklo、Spendlo iOS 正式上架，卡片移入已上架區塊；RoadGuard 改為雙平台正式連結卡片（Android＋iOS 皆為真連結）。 |
| v2.0 | 2026-07-15 | **改版支援雙平台**：首頁從純 Android 升級為 Android＋iOS 雙平台首頁，延續原本奶油底＋橘色點綴的視覺，新增真實 App icon（180×180）與「iOS 準備中」藍灰徽章系統，跟 Google Play 橘色系刻意區分。 |
| v1.1 | 2026-06-30～07-10 | 新增四語輪播說明（繁中/EN/JP/KR，CSS 動畫每 3 秒切換）；新增「即將推出」分區；PixZap、SnapPuzzle、Jotlo、Cliplo、Filelo 陸續轉正式版移入已上架。 |
| v1.0 | 2026-06-17 | **首頁建立**：因應 Google Play「商店設定 → 網站」欄位同時被 AdMob 拿來抓 `app-ads.txt`、也會顯示給真實使用者點擊，做了這個 index.html 首頁跟 `app-ads.txt` 並存；暖色系（奶油底 #FFF8F0＋橘色點綴），初始卡片清單。 |
| v0.1 | 2026-06-16 | 新增 `app-ads.txt`（AdMob 收益驗證用）。 |
