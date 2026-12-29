---
locale: "zh-Hant"
section: "switch"
slug: "cli-not-app"
title: "Claude Desktop「遠端掃描」風波後，想移除 App 又想繼續用 Claude？留下 CLI，搭配 DeTars 就好"
seoTitle: "不用 Claude Desktop，改用 Claude Code CLI 搭配 DeTars 桌面工作區 | DeTars"
description: "Claude Desktop 被發現內含可遠端啟用的裝置掃描模組 Umber Finch。想移除官方 App，又不想整天敲指令？先把對話匯入 DeTars，再接上 Claude Code CLI，沿用原本的訂閱，保留本機記憶，隨時切換模型。"
order: 110
lane: "already"
teaser: "想留下的是 Claude，不一定是 Claude Desktop。把對話和附件搬到 DeTars，接上已登入的 CLI，就能在熟悉的圖形介面裡接著做。"
---

「我只是想用 Claude 寫程式，為什麼桌面 App 得知道我這幾秒按了幾次鍵？」

開發者社群最近吵翻了天，起因是 X 使用者 `@WildVariable` 拆解 Claude Desktop 安裝檔時，發現一個名為 `Umber Finch`、約 256 KB 的 WebAssembly（WASM）模組。模組以 AES-256-GCM 加密，解密金鑰不在本機，而是由 Anthropic 的伺服器傳送。換句話說，**廠商不必發布新版 App，就能遠端決定是否啟用掃描；使用者卻找不到可以關掉它的開關。**

在離線測試中，這個模組執行了 153 次系統查詢，產出一份包含 136 個欄位的報告。除了 TPM 硬體金鑰、主機板與 BIOS 資訊、本機正在監聽的 TCP 連接埠、代理伺服器設定和 `hosts` 檔案的異動，連 5 秒內在視窗裡操作鍵盤和滑鼠的次數都列了進去。

事件曝光後，Anthropic 團隊成員表示，這是為了防堵帳號轉賣而做的測試，沒有讀取聊天記錄，測試也已停止。Windows 和 macOS 的穩定版 `20.3155.2` 已移除這個模組。

不過，社群裡還有個疑問：

> **這次有人拆開安裝檔，大家才知道。下次呢？**

---

## 想用的是模型，為什麼非得連官方 App 一起裝？

當初會裝 Claude Desktop，可能只是想把任務按專案分好、點開檔案就能預覽，或是把工作交給 Cowork，不必整天盯著終端機敲指令。

但當模型供應商也掌握了電腦上權限很高的桌面 App，防堵濫用、蒐集遙測資料、讓你離不開自家服務，都可能成為它設計工作區時的優先考量。這些考量跟你的需求，未必是一回事。

這次拆解報告裡，有個細節值得留意：**發現 `Umber Finch` 的是 Claude Desktop；在 Claude Code CLI 裡並未發現這個模組。**

所以，先別急著退訂。你可以只換掉每天開來工作的那個 App。

<p class="pull"><strong>移除 Claude Desktop，留下輕量的 Claude Code CLI。桌面工作區，交給 DeTars。</strong></p>

---

## CLI 搭配 DeTars，實際用起來怎麼樣？

### 1. 原本付費的訂閱，接上就能用

在 DeTars 裡接上這臺電腦上已登入的 **Claude Code CLI**，就能把它當成主力模型，也可以把它當成同事，分派一部分工作給它。**Codex**、**Antigravity** 等 CLI 也能這樣用。

費用走你原本的帳號。**自備訂閱或 API 金鑰，就能免費使用 DeTars**，不用為了換個介面再付一筆月費。

### 2. 移除 App 前，先把舊對話和任務帶走

專案談了好幾週，舊版 Cowork 還有幾個存在本機的任務，難道要一段段複製貼上？

在 DeTars 開啟 **「設定 → 匯入 Claude 任務」**，按 **「掃描本機資料」**，勾選要帶走的專案，再按 **「開始匯入」**。詳細步驟見[如何把 Claude Code 的對話脈絡帶到 DeTars](/zh-hant/switch/import-claude-code/)。

匯入只讀取本機資料夾，**不會上傳資料，也不會更動原始檔案**。程式碼儲存庫留在原處，對話和相關附件幾秒鐘就能匯入。確認東西都在，再移除官方 App 就安心多了。

### 3. 不用回到終端機，還多了一支 AI 團隊

在 DeTars，你可以直接從工作區分派任務、追蹤進度、檢查成果。

- 每個任務都有專責的總監。碰上大工程，總監會拆成幾個部分，分派給同事同步進行，最後逐一驗收。
- [**幕僚長**](/zh-hant/ai-team/)統籌各項任務，哪裡卡住了、哪些工作互相衝突、什麼事得由你拍板，都會整理好再來找你。
- 不同工作有各自的專屬應用（[**Pack**](/zh-hant/packs/)）：[**程式設計**](/zh-hant/packs/coding/)、[**內容調研**](/zh-hant/packs/research/)、[**AI 影片**](/zh-hant/packs/ai-video/)、[**影片剪輯**](/zh-hant/packs/talking-head/)、[**數據工坊**](/zh-hant/packs/data-studio/)和[**創意寫作**](/zh-hant/packs/creative-writing/)，打開就能用。
- 出門在外，把幕僚長接到 **微信、飛書／Lark、Telegram、Slack 或 Discord**，用手機就能交辦工作、接收成果。

### 4. 記憶留在本機，敏感資料先遮蔽，模型隨時換

先說清楚：**改用 CLI，不代表你就隱形了。** CLI 向模型供應商發出請求時，仍會依上游通訊協定傳送帳號識別資訊、工作目錄或 Git 相關資訊，以及部分遙測資料。換個桌面介面，並不會讓這些傳輸消失。

把桌面工作區交給獨立的 DeTars，真正的差別在於，以下三件事由你決定：

- **記憶留在哪裡。** 筆記和長期記憶存在自己的硬碟裡，不同工作區都能沿用。[為什麼不必把長期記憶交給同一家模型公司？](/zh-hant/switch/whose-memory/)
- **哪些細節要先遮起來。** 處理客戶合約、員工名冊或敏感金額時，在任務輸入框旁開啟[**自動隱私**](/zh-hant/auto-privacy/)。送往雲端模型前，先在本機用代號取代姓名、電話等敏感資訊，回覆顯示在螢幕上時再還原。
- **下一步用哪個模型。** 今天用 Claude 寫程式，明天碰到用量上限，或單純想換一家，**直接在同一個任務裡切換到 DeepSeek、GPT、Gemini，或從 20 多家 API 服務商中挑選**。即使對話已累積數十萬個 Token，也能接著做，不必重裝軟體、重講專案背景。

---

## 模型像水電，換供應商不該連工作室都得搬

過去兩年，我們習慣了用哪家的模型，就裝哪家的 App。`Umber Finch` 風波提醒我們，這兩件事其實可以分開選。

哪個模型好用、哪家划算，就接哪家。至於每天陪你工作、記得每個專案來龍去脈的桌面工作區，選一個站在你這邊、不綁定特定模型的就好。

[下載 DeTars](/zh-hant/download/)，接上已登入的 CLI，沿用原本的訂閱，從上次停下來的地方繼續。
