---
title: "為什麼快取命中率會左右個人用 AI 代理的獲利能力"
description: "單價一直在降，AI 代理的帳單卻一直在漲——因為 AI 代理反覆執行任務時會大幅增加模型呼叫次數。贏得個人用 AI 的，是那些讓模型快取保持高命中的團隊。"
locale: zh-Hant
publishedAt: 2026-06-20
author: DeTars Research
generatedBy: editorial
tldr: "單價在降，但一個任務裡 AI 代理要呼叫模型很多次，所以總帳單反而漲。提示快取能把命中的輸入壓到約基礎價的 10%——前提是你的系統讓快取保持高命中。依快取狀態分派請求，正是個人用 AI 代理能負擔得起的關鍵。"
sources:
  - title: "DigitalOcean — Anthropic / OpenAI 模型的提示快取"
    url: "https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean"
  - title: "AI Cost Check — 提示快取的成本節省(OpenAI vs Anthropic)"
    url: "https://aicostcheck.com/blog/ai-prompt-caching-cost-savings"
faq:
  - q: "單價一直降，為什麼 AI 代理帳單反而漲？"
    a: "因為 AI 代理執行一項任務時，不會只呼叫一次模型——它要規劃、呼叫工具、複審、重試，常常每個任務幾十到上百次模型呼叫。用量漲得比單價降得快，總帳單就上去了。"
  - q: "提示快取能省多少？"
    a: "命中的輸入按約基礎輸入價的 10% 計費——重複部分省約 90%。實際系統普遍把總 token 成本壓低 70–90%，但只對真正命中快取的上下文有效。"
draft: false
---

AI 圈有個讓人安心的說法：模型越來越便宜，所以執行 AI 代理也會越來越便宜。這種說法容易誤導人。單價確實在降——但一個 AI 代理任務不是一次模型呼叫。它要規劃、召集專員、呼叫工具、複審自己的產出、失敗重試：常常每個任務幾十到上百次呼叫。<strong>用量漲得比單價降得快，個人用 AI 代理的帳單是漲，不是跌。</strong>

個人用 AI 的瓶頸不在能力，而在每項任務的成本與收益。要讓一般人放心把工作交給助理一連執行幾小時，每項任務的成本就得低到一般訂閱費足以支應。

## 省的錢到底在哪

最大的槓桿是提示快取。AI 代理迴圈裡每次呼叫都要重發一大段幾乎不變的上下文：系統提示、工具定義、正在處理的文件。如今服務商允許你把這段開頭內容快取起來，重複讀取按約<strong>基礎輸入價的 10%</strong>計費——重複部分省約 90%([DigitalOcean](https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean))。實務上，用好它的系統能把總 token 成本壓低 <strong>70–90%</strong>([AI Cost Check](https://aicostcheck.com/blog/ai-prompt-caching-cost-savings))。

但有個前提：折扣只對<strong>命中</strong>快取的上下文生效。快取的有效時間很短，只要改動快取區段之前的內容或順序，就可能失效。如果 AI 代理的執行流程設計不周，就會一再錯過快取，每次都得付全額。

## 為什麼路由設計才是競爭優勢

要省下這筆錢，光靠切換設定還不夠，得從架構著手。系統必須<strong>趁快取仍有效時安排下一次讀取</strong>：每次呼叫都要維持相同的前文，並選擇仍保有這段快取的供應商和模型。這就是依快取狀態分派請求。這項工程不起眼，也很難另外收費，卻決定了個人用 AI 代理能否獲利。

這也是大平臺難以跟進的原因：如果銷售 token 正是毛利來源，就很難主動調整系統來減少這筆營收。

## DeTars 怎麼做

DeTars 依快取狀態分派請求——讓模型的 KV / 提示快取保持高命中，重複上下文不重複計費。這個效果還會和大趨勢疊加：單價越降，同一套路由讓每個任務更便宜。更便宜的任務，才讓一個"永遠線上、能跑一整夜"的 AI 代理成為普通人真正負擔得起、願意一直開著的東西。
