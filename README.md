# Catalog_GodzillaPaul｜Netlify 會員版

此版本將登入入口與原 Catalog 分開：

```text
index.html              公開登入入口
login.css / login.js    登入頁樣式與 Identity 流程
login-assets/           登入頁公開品牌素材
catalog/                受 member 角色保護的會員區
catalog/apps/           已整合的五個工具頁
catalog/products/       已整合的商品試算與商品內容頁
netlify.toml            Netlify CDN 權限、標頭與 Functions 設定
netlify/functions/      新使用者自動加入 member 角色
package.json            Netlify Identity 伺服器驗證套件
```

## Netlify 後台設定

1. 將整個資料夾推送到 Private GitHub repo，並在 Netlify 建立專案。
2. 到 `Project configuration > Identity` 啟用 Identity。
3. 到 `Identity > Registration preferences` 設為 `Invite only`。
4. 到 `Identity > Users` 邀請會員。
5. 新接受邀請的使用者會由 `identity.mts` 自動取得 `member` 角色。
6. 若帳號是在此功能部署前建立，請進入該使用者明細頁，手動加入 `member` 角色，再登出、重新登入。
7. 入口的「申請使用權」會送到 Netlify `Forms > access-request`；收到申請後，依本名與 Email 確認身分，再到 Identity 寄出邀請。
8. 如需收到新申請通知，可在 Netlify 的 Forms 通知設定中加入你的管理信箱。
9. 「忘記密碼」會寄送 Netlify Identity 重設信；使用者點信件連結設定新密碼後，回入口以新密碼登入。

## 權限行為

- `/`：任何人都能看到登入頁，但看不到 Catalog 內容。
- 登入使用受邀 Email＋密碼；顯示帳號只供管理辨識，不作為登入憑證。
- `/catalog/*`：只有 JWT 包含 `member` 角色的使用者可讀取。
- 未登入者直接輸入 `/catalog/`、子頁、CSS、JS、JSON 或圖片網址，均會回到登入入口。
- 五個工具已搬入 `/catalog/apps/`，包含現實人生、退休規劃、月配息、資產加速器、房產現金流。
- 退休規劃已替換為 `retirement-planning-main-u-sa-fixed` 版本，返回連結指向正式 Netlify 會員目錄。
- 商品解方庫已搬入 `/catalog/products/`，包含 PFW、PF566、PFA、PFJ、PFK、UND、CIA、CIB、PFN。
- PFW、PF566、PFA、PFJ、PFK、PFN 商品試算支援 A4 單頁 PDF 匯出；PDF 套件使用本地檔案，不依賴 CDN。
- 馬上幸福與富邦錢包活動回饋已下架，相關回饋列已在商品頁隱藏。
- 理賠案例庫的 12 組案例均已放在 `/catalog/claims/` 內；身故理賠、國外收據、產險與其他四個尚無內容的分類會明確標示「建置中」。
- 商品、工具與案例頁的 Logo／返回連結均採相對路徑，不會因更換網域或本機預覽而跳回舊站。
- 專案只保留唯一的 `/catalog/` 會員區；請勿再放入未受角色規則保護的目錄副本。
- 全站已加入 Content Security Policy 與 Permissions Policy；Chart.js 暫時固定使用指定版本 CDN，其餘既有 PDF 套件優先使用本機檔案。
- PFW、PF566、PFA、PFJ、PFK、PFN 六個美元商品的美元／台幣匯率，統一優先由 `netlify/functions/exchange-rate.mjs` 伺服器端抓取三個獨立來源，成功結果於 Netlify CDN 快取 30 分鐘；若 Function 暫時失效，瀏覽器會再嘗試直接來源、最近 7 天成功值，最後才使用預設 32。
- 六個美元商品的匯率統一顯示到小數點後一位，並保留「更新最新匯率」按鈕；更新期間按鈕會鎖定，避免重複送出請求。

## 測試提醒

Netlify Identity 需要 HTTPS 與已啟用的 Netlify 專案。一般本機伺服器與 `file://` 會顯示「本機預覽」並略過會員驗證，方便檢查版面；正式部署仍由 Netlify CDN 的 `/catalog/*` 角色規則保護。完整邀請、登入與 CDN 角色規則仍應在 Netlify 部署網址測試。

## 月配息基金提解率（預先公告）

- 預設值在 `catalog/apps/shared/monthly-dividend-funds.js`，三個工具（月配息、資產加速器、房產現金流）共用。
- 每次開啟或更新時，會先查官方網站（`netlify/functions/fund-market.mjs`），再查 Google Sheet。
- **官方或 Sheet 的配息日期必須 ≥ 預設檔的 `rateDate`，才會覆蓋提解率。**
- 投信提前公告下個月的提解率時：把該基金的 `rate` 改成新值、`rateDate` 改成下個月 1 號，再把三個工具 HTML 裡的 `monthly-dividend-funds.js?v=` 版本號更新。等官網出現該月的配息紀錄後，就會自動回到即時查詢值，不需要再改回來。
- 2026-12-17：ACE17 預先套用 2027/01 起的提解率 0.7155（`rateDate: 2027-01-01`）。

## UOS 真鑫富變額壽險試算（2026-12-17 新增）

- 頁面：`catalog/products/uos/`；計算引擎：`catalog/products/uos/js/uos-engine.js`。
- 依公司 Excel 建議書「UOS V1.0-1151211」的「計算內容」逐月公式：躉繳、保費費用依金額級距（未滿 200 萬 5%、200–500 萬 4%、500–1,000 萬 3%、1,000 萬以上 2%）、每月扣保險成本、無帳戶管理費、解約費用第 1 年 2%／第 2 年 1%。
- 報酬率情境與建議書相同：輸入值、2%、0%、負的輸入值。
- 本商品為躉繳，不能增額。
- 可選「自動調整基本保額（VU15）」：31、41、51、61、71、91 歲依最低比率 × 帳戶價值調降保額（乙型用比率 − 1，91 歲起為 0），只降不升。2026-12-18 以 Excel 對帳 8 組條件 × 四種報酬率，共 2,051 個年度（含逐年保額）全部一致。
- 「新臺幣貨幣帳戶（NTD01）扣保險成本」：輸入配置比例（5%–100% 整數），試算貨幣帳戶能支付保險成本的年數、用盡年齡與累計扣除；逐年明細預設收合。依主約第十一條，保險成本先扣新臺幣貨幣帳戶，不足再扣其他標的；首月成本自首次投資配置金額扣除。貨幣帳戶不計利息（宣告利率不得為負，以 0% 保守估計）；配息標的依情境報酬率成長。兩帳戶成長率相同時，合計帳戶價值與主試算完全一致（已驗證）。NTD02 是新臺幣專屬帳戶，不可配置。報酬率輸入 0% 時，重複的情境只列一次。
- 未納入：全委帳戶月提解、部分提領、健康管理保險成本折扣。
- 2026-12-17 已用 Excel 對帳 7 組條件（甲／乙型、男／女、兒童、65 歲以上、四種保費級距）× 四種報酬率，共 1,578 個保單年度全部一致。
- 費率表（保險成本、保額倍數）取自建議書 COI／DATA 工作表；建議書改版時請重新抽表並對帳。

## V系列／UOS 商品切換（月配息計算機、資產加速器、房產現金流）

- 三個工具選月配息標的的地方，都有「V系列｜UOS」按鈕。選擇存在瀏覽器（localStorage `gp_monthly_product_mode`），三個工具共用，預設為 V系列。
- V系列：扣保費費用後全數投入配息標的（原算法）。
- UOS：扣保費費用後 5% 配置新臺幣貨幣帳戶（扣保險成本），95% 投入配息標的，所以月配息是 V系列的 95%。這裡只顯示配息金額差異；保險成本細節在 UOS 試算頁。
- 共用邏輯在 `catalog/apps/shared/monthly-dividend-funds.js`（`productModes`、`mountProductToggle`、`productNote`）。若 UOS 配置比例要調整，改 `productModes.UOS` 即可三個工具同步。

## CIB／CIA 癌症險（取代 CLX／CLZ，115.10.23 起適用）

- `catalog/products/clx/` 改為 `cib/`（女性・真馨守護），`clz/` 改為 `cia/`（男性・豪愛守護）；舊網址由 `netlify.toml` 轉到新頁。
- 保費試算邏輯在 `cib/calc.js` 與 `cia/calc.js`，兩份內容相同，修改時要一起改。
- 費率：10 年繳 0～65 歲、20 年繳 0～55 歲、30 年繳 0～45 歲；保額 50～500 萬；保障終身至 95 歲。
- 折扣相加：繳費方式 1%＋健康管理 1%＝2%。健康管理折扣 18 歲起適用；未滿 18 歲投保者，最早從 19 歲那個保單年度開始。
- 重度癌症第 2 年起給付「保額」與「年繳保險費總和 × 1.06」較大者；特定癌症第 2～6 年起加碼 10%～50%。
