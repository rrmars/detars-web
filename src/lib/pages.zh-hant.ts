import { assets, availability, dl } from "@/lib/download";
import type { PageContent, PageKey } from "@/lib/pages";

export const pagesZhHant: Record<PageKey, PageContent> = {
  "how-it-works": {
    title: "DeTars 怎麼用 | 一句話進去,成品出來",
    description: "從你常用的任意聊天軟體,給 DeTars 一句話或一張圖。它在後台替你跑好幾小時,做完主動回來找你。",
    kicker: "怎麼和它一起生活",
    h1: "一句話甩給它,<span class='o'>剩下的它替你跑完。</span>",
    answer:
      "DeTars 從你已經在用的聊天軟體接收輸入,在後台替你長跑——幾小時、甚至一整夜——做完主動回來找你。它替你活著,不是等你伺候它。",
    sections: [
      {
        h2: "同一個母題",
        intro: "你和 DeTars 的每一次協作,都是同一個形狀。",
        blocks: [
          {
            type: "list",
            items: [
              "<b>輸入來自任何地方。</b>從你已經在用的聊天軟體——Telegram、Slack、飛書或微信——發一句話或一張圖,不用學新 App。",
              "<b>它在後台替你長跑。</b>它自己規劃、召集專員、連幹好幾小時,不用你盯著。",
              "<b>它做完主動回來找你。</b>活幹完了——或真需要你拍板時——它會來找你。"
            ]
          }
        ]
      },
      {
        h2: "各個通道並不一樣",
        intro: "不管從哪裡發過去,幹的活是同一件;但能在聊天視窗裡<i>直接操作</i>多少,不一樣。",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Telegram、Slack、飛書——體驗更完整。</b>在通道支援的範圍內,確認與選擇會以原生按鈕、卡片的形式回來,語音也能收發。",
              "<b>微信——純文字兜底。</b>活一樣幹、結果一樣給,只是以純文字送達。互動更受限:你用文字回覆,而不是點卡片;豐富互動與語音回覆會退回純文字。",
              "<b>沒有任何一步依賴豐富互動。</b>DeTars 發出的每一次確認都有純文字形態,純文字通道不會卡住任務。"
            ]
          }
        ]
      },
      {
        h2: "四種已經在用的方式",
        blocks: [
          {
            type: "cards",
            items: [
              { tag: "召喚", title: "🕯️ 一位想請教的古人", body: "說出名字,TA 就用自己的口吻和你聊,始終不出戲。" },
              { tag: "個股筆記", title: "💡 聽到的一支股票", body: "隨口提一句,它持續盯著,有異動就回來找你。它沒接券商,也沒有下單工具。" },
              { tag: "口播數位人", title: "🎙️ 一段口播", body: "在外隨手拍,出帶字幕的成片——真人原聲保留,不拿 TTS 頂替。" },
              { tag: "內容調研", title: "🔍 路上聽到的事", body: "一句話甩過去,出一份帶出處的報告,並持續追蹤這個話題。" }
            ]
          }
        ]
      },
      {
        h2: "它為什麼不是又一個聊天機器人",
        blocks: [
          {
            type: "p",
            html:
              "聊天機器人等你說話、然後忘掉。DeTars 拎著一個目標:它會想<b>怎麼幹</b>、出錯能復原、只有拿得出證據才算做完。聊天視窗只是表面——活兒在底下發生。"
          }
        ]
      }
    ],
    cta: { label: "看它憑什麼靠得住 →", route: "/reliable" }
  },

  reliable: {
    title: "DeTars 憑什麼靠得住 | 六件別人做不到的事",
    description: "DeTars 把聰明但靠不住的 AI,變成一支你敢把真正的活交出去的團隊:會自己想、打不垮、不能騙你、有免疫系統、是你的、不被綁架。",
    kicker: "它憑什麼靠得住",
    h1: "可靠,<span class='o'>寫死在架構裡。</span>",
    answer: "今天的模型像個聰明但靠不住的實習生。DeTars 用六條結構性能力讓它值得託付——不是口頭承諾,是可以當場驗證的機制。",
    sections: [
      {
        h2: "六件事",
        blocks: [
          {
            type: "list",
            items: [
              "<b>它自己會想。</b>給它一個目標,它自己拆解、召集專員、盯進度、該等就等、該續就續。怎麼幹是當場想的,不是焊死的腳本。",
              "<b>它打不垮。</b>限流、逾時、休眠、當機——它把每一個當成可繞過去的事實:退避、重試、存檔、續跑。掛著通宵跑,早上看結果。",
              "<b>它不能騙你。</b>「做完了」是一張必須兌現的收據:交付了、有證據、過了複審。每份引用按內容雜湊封印——改一個字立刻失效。",
              "<b>它有免疫系統。</b>它主動抓自己的毛病,把每個變成永久的回歸覆蓋;它甚至兩次抓出了自己檢查工具裡的 bug。",
              "<b>它是你的。</b>住在你電腦裡;學到的每條都要你點頭,且存成你硬碟上的檔案。沒人能像 Rewind、Humane 那樣把它變磚塊。",
              "<b>它不被綁架。</b>哪件事用哪個大腦合適就用哪個——所有主流模型,中美都有,也可以是你筆電上的本機模型,隨時切。引擎自有,不是套別人 API 的殼。"
            ]
          }
        ]
      },
      {
        h2: "而且它會<span class='o'>自我進化</span>",
        intro: "可靠不是一次調出來的,而是複利累積。三個飛輪讓每個版本都更難被打敗。",
        blocks: [
          {
            type: "list",
            items: [
              "<b>自我加固。</b>它主動抓自己的毛病,把每個變成永久的回歸覆蓋——每個版本都比上一版更難被難倒。這種可靠性買不到,只能一點點攢出來。",
              "<b>記憶自最佳化。</b>它持續重組、修剪自己的記憶系統,讓檢索隨規模增長依然敏銳——而它記住<i>關於你</i>的每一條,仍要你點頭。",
              "<b>自我擴展。</b>當一個任務需要它沒有的能力時,它會自動生成、安裝並管理自己的 Tool 和 Skill——自主長出新能力,不用等發版。"
            ]
          }
        ]
      },
      {
        h2: "水面下:撐起這份靠譜的工程",
        intro: "細節你不用懂——但每一樣效果都可驗證,哪怕實作是我們不外傳的核心 IP。",
        blocks: [
          {
            type: "list",
            items: [
              "資料庫級寫入紀律,一群 AI 同時幹活也不會互相覆蓋。",
              "證據內容指紋:沒讀過或被改過的資料,引用不了。",
              "快取感知路由讓模型的 KV / 提示快取保持高命中——重複脈絡不重複計費,長任務省下大量 token,模型越降價它越便宜。",
              "百萬字材料先消化成索引,模型還沒看第一個字就備好。",
              "守恆的預算帳本,它無法給自己無限授權或無限燒錢。",
              "一個唯讀的「第二個腦」中途回看整輪,把糾偏餵回去。",
              "分型急救:限流、逾時、被攔各走不同通道。",
              "不可逆動作(下單、外發、敏感憑證)預設鎖死,要你親手授權。"
            ]
          }
        ]
      }
    ],
    cta: { label: "看真實場景 →", route: "/scenarios" }
  },

  download: {
    title: "下載 DeTars | Mac 與 Windows",
    description: "取得 DeTars：支援 Mac（Apple 晶片）與 Windows 10/11（x64）。你的 AI 團隊跑在你自己的電腦上——記憶留在你自己的硬碟裡。",
    kicker: "下載",
    h1: "在<span class='o'>你自己的</span>電腦上開始。",
    answer:
      "DeTars 原生支援 macOS 與 Windows。下載是開始,不是承諾一個維護專案——而且從第一天起,你的記憶就留在你自己的硬碟上。",
    sections: [
      {
        h2: "選擇你的平台",
        blocks: [
          {
            type: "tiles",
            items: [
              { title: "macOS", sub: "Apple 晶片(M 系列)。", note: availability.macArm ? "下載 .dmg" : "即將開放", href: availability.macArm ? dl(assets.macArm) : undefined },
              { title: "macOS", sub: "Intel。", note: availability.macIntel ? "下載 .dmg" : "即將開放", href: availability.macIntel ? dl(assets.macIntel) : undefined },
              { title: "Windows", sub: "Windows 10/11(x64)。", note: availability.win ? "下載 .exe" : "即將開放", href: availability.win ? dl(assets.win) : undefined }
            ]
          },
          { type: "p", html: "<b>在 Windows 上安裝：</b>這個版本還沒有程式碼簽章，Windows 可能提示「Windows 已保護您的電腦」。點<b>「其他資訊」→「仍要執行」</b>即可。" }
        ]
      },
      { h2: "其他安裝方式", intro: "習慣用命令列？下面幾種方式裝的是和上方按鈕同一個安裝包，安裝前都會校驗 SHA-256。", blocks: [{ type: "commands", items: [
        { label: "Mac · Homebrew", code: "brew trust rrmars/tap\nbrew install --cask rrmars/tap/detars" },
        { label: "Mac · 終端機", code: "curl -fsSL https://get.detars.xyz/install.sh | sh" },
        { label: "Windows · PowerShell", code: "irm https://get.detars.xyz/install.ps1 | iex" }
      ], note: "Homebrew 第一次使用第三方倉庫時需要先信任一次。無論用哪種方式安裝，之後 DeTars 都會自動更新。" }] },
      {
        h2: "你會得到什麼",
        blocks: [
          {
            type: "list",
            items: [
              "一支本機執行、記得你的私人 AI 團隊。",
              "所有主流模型,加上本機模型,隨時可切——不被綁定。",
              "記憶存成你硬碟上的檔案;不強制上傳任何一家伺服器。"
            ]
          }
        ]
      }
    ]
  },

  faq: {
    title: "DeTars 常見問題 | 尖銳問題,直接回答",
    description: "關於可靠性、隱私、降價壓力、廠商綁定,以及 DeTars 與聊天機器人/雲端 agent 區別的直接回答。",
    kicker: "常見問題",
    h1: "尖銳的問題,<span class='o'>直接的回答。</span>",
    answer: "不繞行銷迷霧。把最尖銳的異議直接答了——連誠實邊界一起講清。",
    sections: [
      {
        h2: "問答",
        blocks: [
          {
            type: "faq",
            items: [
              { q: "這不就是又一個 GPT Store 範本?", a: "不是。GPT Store 是一次性提示詞容器——沒記憶、不跨應用、沒本機權限。DeTars 的 pack 是有狀態、可成長、跨工具、記得你的 agent。它不會讓你丟東西,因為它從沒讓你「擁有」過東西。" },
              { q: "你不就是套了 OpenAI/Anthropic?一降價你就死。", a: "降價已經發生——而且是幫我們。單價每年降約 10×,但 agent 迴圈把用量推高約 100×,消費級 agent 的總帳單反而漲。快取感知路由 + 多供應商 + 本機協同才是護城河,越降價越值錢。" },
              { q: "本機主權 AI 是墳場(Rewind、Humane、Pi)。", a: "公允。我們的差異:不賣「本機」當特徵,賣「靠得住的私人 AI 團隊」這個體驗,主權是副產品。疊加 brick 事件與監管,市場正從 1% 極客推向大眾。" },
              { q: "我的資料私密嗎?", a: "記憶與身分是你硬碟上的檔案,新記憶要你確認。全本機語音迴路首版在本機跑。誠實邊界:常駐陪伴仍是路線圖。" },
              { q: "投資 pack 是在給投資建議 / 幫我下單嗎?", a: "不是。它做帶證據巡檢與決策留痕的個人投研。它下不了單——因為整個產品裡沒有任何券商對接、沒有下單工具,也沒有地方填券商憑證。" },
              { q: "2025「agent 元年」沒兌現,憑什麼 2026 不一樣?", a: "我們不賭某一年,賭的是這個十年。2025 沒出圈,是因為可靠性、單位經濟學、信任沒到位——而這三件正是 DeTars 解決的。" }
            ]
          }
        ]
      }
    ]
  },

  about: {
    title: "關於 DeTars | 你擁有的,不是租的",
    description: "DeTars 是個人 AI 時代的個人電腦——一套你擁有的主權 agent 底座。為什麼是現在,以及誠實邊界。",
    kicker: "關於",
    h1: "<span class='o'>AI 時代</span>的個人電腦。",
    answer:
      "DeTars 是你永久的第三方終端:一套跑在你擁有的硬體上、從你已在用的聊天軟體可達、在後台幹活並主動回來找你的主權 AI 底座。",
    sections: [
      {
        h2: "為什麼是現在",
        blocks: [
          {
            type: "list",
            items: [
              "<b>經濟學翻轉。</b>單價在降,但 agent 迴圈把用量翻上去——誰先把消費級 agent 的單位經濟學做正,誰吃下品類。DeTars 用快取感知路由把帳單壓住(KV/提示快取高命中,重複脈絡不重複計費)。大廠結構上跟不了,跟了就吃自己毛利。",
              "<b>主權變成大眾情緒。</b>被撤銷的產品 + 收緊的監管,讓「你的 AI 不會被變磚塊」從極客特徵變成大眾關切。",
              "<b>模型變成 commodity。</b>互通協議塵埃落定後,唯一沒決出的是:誰擁有使用者側的終端。這個位置還空著。"
            ]
          }
        ]
      },
      {
        h2: "誠實邊界",
        blocks: [
          {
            type: "p",
            html:
              "我們只講今天能兌現的:全本機語音是首版迴路,不是常駐陪伴;當機開機自動喚醒仍在收尾;自動安裝新 skill 僅提議、未上線。本站每一句,都經得起追問。"
          }
        ]
      }
    ],
    cta: { label: "看它怎麼保持可靠 →", route: "/reliable" }
  },

  updates: {
    title: "DeTars 更新 | 正在發布什麼",
    description: "DeTars 的發布記錄——進展的證據,不是一份棄置的宣傳冊。",
    kicker: "更新",
    h1: "進展的<span class='o'>證據。</span>",
    answer: "一份簡短、誠實的更新日誌。我們讓它一直活著,好讓你——以及搜尋和 AI 系統——總能看到最新的事實。",
    sections: [
      {
        h2: "近期",
        blocks: [
          {
            type: "list",
            items: [
              "<b>寵物管家 · 打磨中。</b>病歷 OCR、36 條帶來源的健康紅線、成長日記 + 月報,打磨好就上線。",
              "<b>2026-06 · 個股筆記上線。</b>證據巡檢、邏輯漂移複審、決策留痕;沒接券商,沒有下單工具。",
              "<b>現在。</b>八個 pack 有了自己的頁面——個股筆記、命運、調研、編程、影片剪輯、AI 影片、召喚、寵物管家(即將上線)——而每一頁的最後,寫的都是它做不到什麼。"
            ]
          }
        ]
      }
    ]
  },

  research: {
    title: "DeTars 研究 | 它自己產出並核驗的報告",
    description: "由 DeTars 內容調研 pack 產出、經證據封印與獨立複審的帶出處研究報告——內容行銷與產品證據合一。",
    kicker: "研究",
    h1: "它寫的報告——<span class='o'>而且造不了假。</span>",
    answer:
      "這裡發布的是 DeTars 內容調研 pack 自己產出的帶出處報告——每一篇都經證據封印、獨立複審、人工抽檢後才上線。報告既值得一讀,又是產品能力的活證據。",
    sections: [
      {
        h2: "這些報告怎麼來的",
        blocks: [
          {
            type: "p",
            html:
              "每篇報告都走一遍 DeTars 自己的可靠性機器——完成收據、證據封印、獨立複審——再經人工抽檢才發布。品質壓倒數量:幾篇真正原創的報告,絕不自動灌水。"
          },
          { type: "p", html: "<b>首批報告正在準備中。</b>稍後回來看,或關注更新頁。" }
        ]
      }
    ],
    cta: { label: "看更新 →", route: "/updates" }
  }
};
