---
title: "AI 代理的可靠性落差：為什麼 Gartner 預計 40% 的 AI 代理專案會被取消"
description: "Gartner 預測到 2027 年底 超過 40% 的代理式 AI 專案會被取消——成本失控、價值不清、風控不足。三個原因指向同一個問題：可靠性。"
locale: zh-Hant
publishedAt: 2026-06-20
author: DeTars Research
generatedBy: editorial
tldr: "Gartner 預計到 2027 年底 超過 40% 的代理式 AI 專案會被取消——成本失控、商業價值不清、風險管控不足。三個原因指向同一個問題：你還不敢讓這些 AI 代理在無人監督下執行。"
sources:
  - title: "Gartner — 到 2027 年底 40%+ 代理式 AI 專案將被取消"
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027"
  - title: "MarTech — Gartner:40% 的代理式 AI 專案會失敗"
    url: "https://martech.org/gartner-40-of-agentic-ai-projects-will-fail-making-humans-indispensable/"
faq:
  - q: "為什麼這麼多 AI 代理專案會被取消？"
    a: "Gartner 給的原因是成本失控、商業價值不清、風險管控不足。很多只是跟風啟動的早期概念驗證；Gartner 還點名'假冒 AI 代理'——把聊天機器人、RPA 重新包裝成 AI 代理——並估計數千家自稱提供 AI 代理服務的廠商中，只有約 130 家名副其實。"
  - q: "能活下來的專案靠什麼？"
    a: "關鍵在於能不能驗證系統的可靠性。執行環境要能從故障中復原，系統要能自動檢查任務是否完成，並保存可查驗的證據。少了這些機制，成本和風險都太高，無法正式上線。"
draft: false
---

2025 年 6 月，Gartner 預測<strong>到 2027 年底，超過 40% 的代理式 AI 專案會被取消</strong>，原因是成本失控、商業價值不清、風險管控不足([Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027))。對這麼熱門的領域來說，這個數字相當驚人。值得進一步看看標題背後的原因。

## 這不是能力問題

今天多數 AI 代理專案還是早期 PoC，市場上很大一部分是"假冒 AI 代理"——把助手、RPA、聊天機器人重新包裝成 AI 代理，卻沒有真正的 AI 代理能力。Gartner 估計數千家自稱提供 AI 代理服務的廠商中，只有約 130 家名副其實([MarTech](https://martech.org/gartner-40-of-agentic-ai-projects-will-fail-making-humans-indispensable/))。模型已經夠強；以它為核心的產品還不夠可靠。

## 三個原因，一個共同問題：可靠性

把這三個原因放在一起看，它們其實是一回事：

- <strong>成本失控</strong>——AI 代理一旦當機就遺失進度，只能從頭再來，白白浪費好幾個小時的運算資源。
- <strong>價值不清</strong>——假裝做完、拿不出證據的 AI 代理，產出沒人敢用。
- <strong>風控薄弱</strong>——無須核准就能執行不可逆操作的 AI 代理，是負債，不是資產。

這些問題反映出同樣的落差：系統還不夠可靠，沒人敢在無人監督時放手讓它執行。這也是專案遲遲無法正式上線的原因。

## 怎麼補上這道鴻溝

能走下去的專案，靠的是經得起驗證的可靠性，而不是亮眼的展示：

- <strong>可復原的執行環境</strong>——預先考慮故障情況，拉長重試間隔、將進度寫入磁碟，從中斷處繼續。
- <strong>可驗證的完成狀態</strong>——"做完了"必須有交付物和證據撐著，不是一句宣告。
- <strong>保存可查驗的證據</strong>——用內容雜湊值固定引用版本，拒絕引用未讀過或已遭修改的資料。
- 對不可逆動作設<strong>強制審核機制</strong>，要人授權才放行。

這些不是口頭承諾，而是實際運作的機制。有了這些機制，精彩的展示才能變成企業敢放心託付工作的產品。DeTars 正是為了彌補這道可靠性落差而設計的。請參閱[它憑什麼靠得住](/zh-hant/reliable)。
