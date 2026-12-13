import type { HomeCopy } from "@/lib/home-copy";

export const homeJa: HomeCopy = {
  metaTitle: "DeTars | あなたの仕事のために。その先の暮らしのために。",
  metaDescription: "DeTars があなたのコンピューターに専属の AI チームを。ディレクターが各タスクを成果物まで仕上げ、首席補佐官がプロジェクト間の矛盾を防ぎます。",
  heroEyebrow: "あなた専属のAIチーム",
  heroH1: "<span class='nw'>あなたの</span><span class='nw'>仕事の</span><span class='nw'>ために。</span><br><span class='grad'><span class='nw'>その先の</span><span class='nw'>暮らしの</span><span class='nw'>ために。</span></span>",
  heroSub: "ツールは目の前の一往復を速くする。チームは一週間の仕事をまるごと支える。<br>DeTars があなたのコンピューターに専属の AI チームを。ディレクターが各タスクを成果物まで仕上げる一方、首席補佐官は過去の決定を探し出し、新しい計画に問いを投げかけ、プロジェクト間の矛盾を防ぎます。取り戻した午後をどう過ごすかは、あなた次第です。",
  heroPrimary: "目標をひとつ渡す →",
  heroSecondary: "どう働くかを見る",
  futureKicker: "私たちがつくる未来",
  futureH2: "あなたのデバイスで、もっと。<br>あなたの可能性を、もっと。",
  futureP: "私たちは独自のプライバシーモデルを訓練し、あなたのデバイス上で動かしています。自動プライバシーをオンにすると、氏名・電話番号・身分証番号などの機微な情報は、クラウドのモデルに届く前にあなたのマシン上でプレースホルダーに置き換えられ、結果が戻ってきたら手元で元に戻されます。さらにローカルモデルがデバイス上で実際の作業を担い、モデルの進化とともに強くなり続けます。計算資源がより身近になるにつれ、DeTarsがあなたのデバイスでできることを増やしていきます。ローカルとクラウド、それぞれの得意を活かし合い、その中心にはいつもあなたのプライバシーを。",
  futureViz: { device: "あなたのデバイス", privacy: "プライバシーモデル · 手元で秘匿化", local: "ローカルモデル · 作業を担い、進化中", cloud: "クラウドモデル · 好きなものを", wire: "外に出るのはプレースホルダーだけ ⟦PERSON_1⟧" },
  proof: [
    { n: "数日", l: "ひとつのタスクが何日も · プロジェクトは進み続ける" },
    { n: "すべての", l: "主要モデル · いつでも切替" },
    { n: "あなたのデバイス", l: "あなたのAIチームの居場所" }
  ],
  verify: "· ここにあるものはすべて、あなたのマシンで確かめられる——スライドの修辞ではない",
  hookKicker: "なぜ、今なのか",
  hookH2: "今日のモデルは、優秀だが<span class='o'>頼りにならない</span>インターンだ。",
  hookP:
    "閃きは眩しい。だが、忘れ、完了を偽り、途中で落ちる。頼りにならないものに、本当の仕事を任せる人はいない。<b>DeTarsは、それを本物を託せるチームに変える。</b>",
  liveKicker: "それと暮らす",
  liveH2: "一行を送る。<span class='o'>仕上げて戻ってくる。</span>",
  steps: [
    { st: "どこからでも入力", sd: "Telegram / Slack / Feishu——一行、または一枚の写真で(WeChatはテキストのみ)" },
    { st: "バックグラウンドで走る", sd: "ひとつのタスクを何日も走らせられる。長期プロジェクトは進み続け、報告に戻ってくる" },
    { st: "向こうから戻ってくる", sd: "<b>あなたのために生きる——逆ではない。</b>" }
  ],
  scenarios: [
    {
      av: "🧭",
      pack: "首席補佐官",
      via: "Slack",
      meta: "首席補佐官 · すべてのタスクを見守る",
      input: "このプロジェクトたち、見ておいて。私が必要なことはまとめて知らせて",
      work: "4つのタスクを見守り中 · 依存関係を調整 · 成果物を確認",
      result: "<b>本日のまとめ</b><br>✓ リサーチレポート納品済み、出典も確認済み<br>⟳ ショートフィルムは第2版を制作中、今夜仕上がり予定<br>⚑ 投資の見直し：あなたの判断が1件必要です",
      story: "プロジェクトが増えるほど、追いかけるだけで疲れてしまう。<b>首席補佐官がチーム全体をまとめます</b>。新しい依頼を伝え、依存関係を整え、上がってきた成果を確かめ——あなたには、結果と本当にあなたが決めるべきことだけを持ち帰ります。ほかのAIは聞かれるのを待つだけ。これは、あなたの代わりに全体を見渡しています。"
    },
    {
      av: "💬",
      pack: "チャット",
      via: "LINE",
      meta: "chat · あなたのメモと過去の判断を覚えている",
      input: "前回のあの仕入れ先、なんで見送ったんだっけ？",
      work: "メモと履歴を検索 · 即答",
      result: "3月の納品が2週間遅れて、あなたは「更新しない」とメモしていました——そのメモがこちら。<br>調達・法務・財務の専門家20人を集めて、代わりの候補をブレストしますか？",
      story: "<b>LINEやSlack、Telegramの中にそのまま住んでいます</b>——別のアプリを開く必要はありません。返事は速く、あなたのことを覚えています。メモも、プロジェクトも、これまでの判断も。違う視点がほしければ、Agentマーケットプレイスから<b>数百種類の専門家</b>を呼んで一緒にブレスト。大きな仕事は、そのままチームへ渡します。"
    },
    {
      av: "🔍",
      pack: "深掘りリサーチ",
      via: "Telegram",
      meta: "pack: research · すべての主張に出典",
      input: "友だちが、Anthropicが上場するって。AIってバブルなの？",
      work: "S-1の原文を読む · ロードショーと予測を照合",
      result: "✓ 洞察のあるリサーチレポート：<br><b>需要は本物、リターンはまだ回収の輪が閉じていない</b>",
      story: "小耳に挟んだ一言から、届出書類、ロードショー、生の数字までたどり、根拠と見解の分かれ目を並べて、出典ごとに問い直せるレポートにして返します。<b>このレポートも、実際にそうやって作られました</b>——読んでみてください：",
      link: { href: "/research/anthropic-ipo-ai-bubble-2026-11-11", label: "読む：AnthropicのIPOとAIバブル（英語）→" }
    },
    {
      av: "☾",
      pack: "召喚",
      via: "DeTars",
      meta: "pack: summon · あなたが選んだ瞬間にとどまる",
      input: "芭蕉さん、毎日同じ満員電車で、心がすり減っています",
      work: "松尾芭蕉 · 元禄二年 · 深川・芭蕉庵",
      result: "「わたしも江戸で宗匠と持ち上げられ、息が詰まりかけました。だから庵を人に譲り、草鞋ひとつで奥州へ出たのです。古池に蛙が飛び込む音ひとつで、一句になる。今日は一駅手前で降りて歩いてごらんなさい——何が聞こえましたか？」",
      story: "物語の中の人も、歴史の中の人も、目の前に呼び出せます。<b>人物はあなたが選んだその瞬間にとどまり</b>、その経験、口調、気性のまま語りかけてきます。今日は松尾芭蕉と旅の話を、明日はシャーロック・ホームズと謎解きを。",
      link: { href: "/ja/packs/summon", label: "召喚を見る →" }
    },
    {
      av: "✷",
      pack: "運命の伴走",
      via: "DeTars",
      meta: "pack: destiny · 星見台",
      input: "転職するか迷っています。カードを3枚引いてくれますか？",
      work: "シャッフル · 過去 / 現在 / 未来",
      result: "ソードの8 → ワンドのナイト → 星<br>あなたを閉じ込めている箱は、ほとんどが自分でつくったもの。現実のトレードオフを書き出してから、動きましょう。",
      story: "いまの状況を話してください。カード、ホロスコープ、シンボルを手がかりに、もやもやを言葉にし、気づきを現実の暮らしへつなげます。<b>星見台でカードをタップすれば、同じリーディングのまま問いを深められます。</b>",
      link: { href: "/ja/packs/destiny", label: "星見台へ →" },
      tarot: [{ pos: "過去", name: "ソードの8" }, { pos: "現在", name: "ワンドのナイト" }, { pos: "未来", name: "星" }]
    },
    {
      av: "▶",
      pack: "AI動画",
      via: "LINE",
      meta: "pack: ai-video · 生成前に予算を確認",
      input: "うちの猫が主役の、15秒の宇宙冒険を作って",
      work: "2つのビジュアル案を提案 · ショットごとに",
      result: "✓ 2つの方向から選べます：<b>レトロSF</b> / <b>手描きの童話</b><br>決めたらショットごとにレンダリングし、MP4で納品",
      story: "頭の中にあるあの映像。まずディレクターがはっきり違うビジュアルの方向性を提案し、<b>お金がかかるのは、あなたが選んでから</b>。「この雰囲気のままで」「同じキャラで別の動きを」——一言で直ります。",
      link: { href: "/ja/packs/ai-video", label: "AI動画を見る →" }
    },
    {
      av: "◈",
      pack: "個別株ノート",
      via: "Slack",
      meta: "pack: equity · 証券会社なし・発注ツールなし",
      input: "ある銘柄の話を聞いて、ついでに聞いてみた",
      work: "あなたの投資理由を分解 · 根拠を見張る",
      result: "🔔 向こうから戻ってきた：決算で、あなたの理由その2が変わりました。話しますか？",
      story: "あなたの投資理由、反対意見、確認ポイントをひとつの場所に。<b>ニュースが入ると、まずこう聞きます：これは、あなたのどの理由を変える？</b>考えを整理する手伝いだけをして、口座には一切触れません。",
      link: { href: "/ja/packs/equity", label: "個別株ノートを見る →" }
    },
    {
      av: "▦",
      pack: "データ工房",
      via: "Telegram",
      meta: "pack: data-studio",
      input: "（売上表を放り込む）今年、粗利がいちばん落ちたのはどこ？",
      work: "項目と定義を確認 · 地域と製品で分解",
      result: "✓ 東日本エリア · ハードウェア −18%<br>ダッシュボード完成。地域をクリックして理由を深掘り",
      story: "表を放り込んで、ひとつ質問するだけで、クリックできるダッシュボードが返ってきます。<b>全体から細部へ、数字から理由へ</b>——分析が会話のように進みます。",
      link: { href: "/ja/packs/data-studio", label: "データ工房を見る →" }
    },
    {
      av: "⌘",
      pack: "コーディング",
      via: "Slack",
      meta: "pack: coding",
      input: "このプロジェクトのログインの流れを理解したい。一番直す価値があるのはどこ？",
      work: "重要なファイルを特定 · 呼び出しを追跡",
      result: "✓ ログイン経路は3つのファイルにまたがっています<br>最も直す価値のある1か所と、その影響範囲",
      story: "巨大で見知らぬコードベースでも、<b>触る前にまず理解します</b>。重要なファイルを見つけ、定義と呼び出しをたどり、影響と選択肢を説明してから、あなたと一緒に修正し、検証します。",
      link: { href: "/ja/packs/coding", label: "コーディングを見る →" }
    },
    {
      av: "🎙️",
      pack: "動画編集",
      via: "LINE",
      meta: "pack: talking-head · あなたの本物の声のまま",
      input: "出先でトーク動画を撮りました。コストの変化についての話です",
      work: "重複をカット · 字幕を修正 · データカードを作成",
      result: "✓ フルプレビュー完成。声はそのまま、重要な数字はデータカードに",
      story: "言いたいことがあるのに、編集に3日も取られるべきではありません。<b>話の構成を整え、字幕を直し、グラフを添えます</b>——あなたは「この間が長い」「この一言が大事」と指さすだけ。",
      link: { href: "/ja/packs/talking-head", label: "動画編集を見る →" }
    }
  ],
  phoneFoot: "同じ一つのかたち：入力 → バックグラウンドで走る → 戻ってくる",
  corridorKicker: "なぜ、信頼できるのか",
  scenes: [
    {
      idx: "01",
      h3: "自分で考える",
      story:
        "ゴールを与える——&lsquo;今四半期に競合3社を調べ、出典付きレポートを出して&rsquo;。仕事を分解し、専門家を立ち上げ、進捗を追い、仕上がった原稿を返す。<b>やり方はその場で考え抜く。あらかじめ焼き付けたスクリプトではない。</b>",
      head: "orchestrator.log",
      lab: "live",
      body: [
        "<span class='hl'>plan</span> goal → 3 subtasks",
        "<span class='ok'>↳</span> agent A · filings",
        "<span class='ok'>↳</span> agent B · news",
        "<span class='ok'>↳</span> agent C · cross-check",
        "<span class='dim'>pause · await A/B → merge</span>"
      ],
      foot: "<b>本物：</b>チームを組み、分業し、止めて再開する——本当に動いている。芝居ではない。"
    },
    {
      idx: "02",
      h3: "倒れない",
      story:
        "本当の仕事は何時間も走る：不安定なネットワーク、レート制限、眠るノートPC。多くのツールは一度のつまずきで何時間も失う。DeTarsはトラブルを事実として扱う——退いて、再試行し、続ける。再起動しても再開する。<b>一晩走らせて、朝に結果を見ればいい。</b>",
      head: "runtime.recovery",
      lab: "03:14",
      body: [
        "<span class='dim'>429</span> rate limited → backoff",
        "<span class='ok'>✓ recovered, resuming step 7</span>",
        "<span class='dim'>sleep</span> checkpoint saved",
        "<span class='ok'>✓ resumed from checkpoint</span>"
      ],
      foot: "<b>本物：</b>エラーは即死ではなく、迂回すべき事実だ。"
    },
    {
      idx: "03",
      h3: "ごまかせない",
      story:
        "AI最悪の手口：やっていないのに&lsquo;できた&rsquo;と言い張る。存在しない出典を引く。DeTarsは&lsquo;完了&rsquo;を<b>必ず履行すべきレシート</b>に変える——納品されたか否か、証拠に裏打ちされているか否か。すべての引用は封印され、一文字でも変えれば即座に無効になる。",
      head: "completion.receipt",
      lab: "verified",
      body: [
        "deliverable ....... <span class='ok'>✓ present</span>",
        "evidence chain .... <span class='ok'>✓ complete</span>",
        "<span class='dim'>sha256: 9f4c…a1e</span>",
        "peer review ....... <span class='ok'>✓ signed</span>",
        "<span class='hl'>citation altered → <span class='dim'>rejected</span></span>"
      ],
      foot: "<b>本物：</b>&lsquo;完了&rsquo;は検証できるレシートであって、気分ではない。"
    },
    {
      idx: "04",
      h3: "あなたのAI。プライバシーを中心に。",
      story: "ローカル保存は、すべてのタスクがオフラインで動くという意味ではありません。クラウドモデルを使う場合、関連するタスク入力はその提供元に送られます。<b>私たちは、ローカルとクラウドのAIを連携させながら、あなたのデバイスでできることを増やす方向を目指しています。</b>",
      head: "local + cloud",
      lab: "デバイス上",
      body: [
        "<span class='dim'>DeTars</span>",
        "クラウドタスク → 関連する入力を送信",
        "目指す方向 → ローカル能力の拡充"
      ],
      foot: "<b>目指す方向：</b>ローカル能力の拡充。全タスクのオフライン実行を約束するものではありません。"
    },
    {
      idx: "05",
      h3: "自分で進化する",
      story:
        "自分のバグを狩り、それを永久的な回帰カバレッジに変え、自分の記憶を再編成する。そして——タスクに足りない能力が必要になれば、自分のToolやSkillを自分で生成し、インストールし、管理する。<b>どのバージョンも、前のバージョンより打ち破りにくい。</b>",
      head: "evolution.log",
      lab: "auto",
      body: [
        "<span class='hl'>regression</span> +1 case sealed",
        "<span class='ok'>↳</span> memory reindexed",
        "<span class='hl'>skill</span> needed: pdf-extract",
        "<span class='ok'>↳ generated · installed · ✓</span>",
        "<span class='dim'>every version harder to break</span>"
      ],
      foot: "<b>本物：</b>複利で積み上がる信頼性——そして、自ら育てる新たな能力。"
    },
    {
      idx: "06",
      h3: "予算を燃やさない",
      story:
        "長時間の無人タスクは、たいてい巨額の請求を意味する。DeTarsはモデルのKV / prompt cacheを熱いまま保つようルーティングするので、繰り返す文脈に二重で支払うことはない——<b>タスクあたりのtokenがはるかに少なく、モデルの値下がりとともに安くなる。</b>メーターを気にせず、一晩中走らせていい。",
      head: "routing.cache",
      lab: "live",
      body: [
        "<span class='dim'>context</span> 184k tokens",
        "<span class='ok'>↳ prompt cache · hit</span>",
        "billed → new tokens only",
        "<span class='dim'>repeat context: not re-billed</span>"
      ],
      foot: "<b>本物：</b>キャッシュを意識したルーティング——請求されるtokenは少なく、暴走する請求もない。"
    }
  ],
  bombCap: "行のコード · その半分はDeTars自身が書いた",
  bombH2: "<span class='o'>DeTarsは、DeTarsでつくられた。</span>",
  bombP: "340万行を超えるコード。<b>その半分は、DeTars自身が書いた</b>。あなたが任せる仕事で、「自分自身をつくる」より難しいものはそう多くない。<b>これはアプリであり、あなたの土台でもある</b>——ここで積み上げた知識、方法、成果は、来年どのモデルが勝っても、あなたのものであり続ける。",
  closeH2: "DeTarsは、あなたの永続的なサードパーティ端末。<br><span class='grad'>あなたの味方になるAI。</span>",
  closeP: "やりたいことを形にし、毎日をよりよくするお手伝い。<br>バックグラウンドで働き、いつものチャットアプリから指示を受け、自らフォローアップする、あなた専属のAIチーム。",
  closePrimary: "あなたのマシンで手に入れる →",
  closeSecondary: "実際の活用シーンを見る",
  guides: {
    kicker: "乗り換える前に",
    h2: "一往復で用が済むなら、今の AI をそのままどうぞ。<br><span class='grad'>あなたがプロジェクトマネージャーになったら、乗り換えどき。</span>",
    cards: [
      { href: "/ja/ai-team/", title: "なぜ AI チームなのか", body: "一つの AI は目の前の一往復を手伝う。チームは 100 のタスクをさかのぼった先の約束を覚えている。" },
      { href: "/ja/switch/", title: "乗り換えるべき?", body: "ChatGPT、Claude、OpenClaw、Hermes やスライドツールで十分なときと、DeTars を使う価値があるとき。17 の問いに正直に答えます。" },
      { href: "/ja/auto-privacy/", title: "自動プライバシー", body: "名前は隠す。話のつじつまは合わせる。暗号解読なしで、AI に二つの契約書を比較してもらう。" },
      { href: "/ja/stories/", title: "ストーリー", body: "最初に編集者に頼むのは、観客席の声をすべて消すこと。それから、もう一本作ってと頼みます。声だけを残したものを。" }
    ]
  }
};
