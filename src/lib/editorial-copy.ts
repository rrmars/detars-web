// Words around the editorial pages: labels, and the "at a glance" box under each page.
// English and Simplified Chinese are the reference; the other locales translate them.
import type { Locale } from "@/lib/site";

export type EditorialLabels = {
  facts: string;
  download: string;
  pricing: string;
  faq: string;
  switchIndex: string;
  moreInGroup: string;
  allQuestions: string;
  moreStories: string;
  originalStory: string;
  alsoIn: string;
  storyKicker: string;
  guideKicker: string;
};

/** Platform names and the sentence around them; `factsBody` fills it from the download availability. */
export type FactsCopy = {
  macArm: string;
  macIntel: string;
  win: string;
  /** "{ready}": the platforms available today. */
  lead: string;
  /** "{soon}": two or more platforms coming soon. */
  soon: string;
  /** "{soon}": exactly one platform coming soon. */
  soonOne: string;
  rest: string;
  listSep: string;
  listLast: string;
};

export const editorialLabels: Record<Locale, EditorialLabels> = {
  "en": { facts: "DeTars at a glance", download: "Download DeTars", pricing: "Pricing", faq: "FAQ", switchIndex: "Should I switch?", moreInGroup: "More questions like this", allQuestions: "All 19 questions", moreStories: "More stories", originalStory: "An original DeTars story.", alsoIn: "Also in", storyKicker: "DeTars Stories", guideKicker: "Should I switch?" },
  "zh": { facts: "关于 DeTars", download: "下载 DeTars", pricing: "价格", faq: "常见问题", switchIndex: "要不要换？", moreInGroup: "同类问题", allQuestions: "全部 19 个问题", moreStories: "更多故事", originalStory: "DeTars 原创故事。", alsoIn: "其他语言", storyKicker: "DeTars 故事", guideKicker: "要不要换？" },
  "zh-Hant": { facts: "關於 DeTars", download: "下載", pricing: "價格", faq: "常見問題", switchIndex: "要不要換", moreInGroup: "同類問題", allQuestions: "全部 19 個問題", moreStories: "更多故事", originalStory: "DeTars 原創故事。", alsoIn: "其他語言", storyKicker: "DeTars 故事", guideKicker: "要不要換" },
  "ja": { facts: "DeTars の概要", download: "ダウンロード", pricing: "料金", faq: "FAQ", switchIndex: "乗り換えるべき?", moreInGroup: "関連する質問", allQuestions: "19 の質問をすべて見る", moreStories: "ほかの物語", originalStory: "DeTars オリジナルストーリー。", alsoIn: "ほかの言語", storyKicker: "DeTars Stories", guideKicker: "乗り換えるべき?" },
  "fr": { facts: "DeTars en bref", download: "Télécharger", pricing: "Tarifs", faq: "FAQ", switchIndex: "Faut-il changer ?", moreInGroup: "D’autres questions du même genre", allQuestions: "Les 19 questions", moreStories: "D’autres histoires", originalStory: "Une histoire originale DeTars.", alsoIn: "Aussi en", storyKicker: "Histoires DeTars", guideKicker: "Faut-il changer ?" },
  "es": { facts: "DeTars de un vistazo", download: "Descargar", pricing: "Precios", faq: "Preguntas", switchIndex: "¿Me cambio?", moreInGroup: "Más preguntas como esta", allQuestions: "Las 19 preguntas", moreStories: "Más historias", originalStory: "Una historia original de DeTars.", alsoIn: "También en", storyKicker: "Historias de DeTars", guideKicker: "¿Me cambio?" },
  "ko": { facts: "DeTars 한눈에 보기", download: "다운로드", pricing: "요금", faq: "자주 묻는 질문", switchIndex: "바꿔야 할까?", moreInGroup: "비슷한 질문 더 보기", allQuestions: "질문 19개 모두 보기", moreStories: "다른 이야기", originalStory: "DeTars 오리지널 이야기.", alsoIn: "다른 언어", storyKicker: "DeTars 이야기", guideKicker: "바꿔야 할까?" },
  "pt-BR": { facts: "DeTars em resumo", download: "Download", pricing: "Preços", faq: "Perguntas frequentes", switchIndex: "Devo trocar?", moreInGroup: "Mais perguntas como esta", allQuestions: "Todas as 19 perguntas", moreStories: "Mais histórias", originalStory: "Uma história original da DeTars.", alsoIn: "Também em", storyKicker: "Histórias da DeTars", guideKicker: "Devo trocar?" },
  "de": { facts: "DeTars auf einen Blick", download: "Download", pricing: "Preise", faq: "Häufige Fragen", switchIndex: "Lohnt sich der Wechsel?", moreInGroup: "Weitere Fragen wie diese", allQuestions: "Alle 19 Fragen", moreStories: "Weitere Geschichten", originalStory: "Eine Originalgeschichte von DeTars.", alsoIn: "Auch auf", storyKicker: "DeTars-Geschichten", guideKicker: "Lohnt sich der Wechsel?" }
};

export const factsCopy: Record<Locale, FactsCopy> = {
  "en": {
    macArm: "macOS on Apple silicon",
    macIntel: "macOS on Intel",
    win: "Windows 10/11 (x64)",
    lead: "DeTars is a desktop app, available today for {ready}",
    soon: "; {soon} are coming soon",
    soonOne: "; {soon} is coming soon",
    rest: ". It is free with your own API keys from 20+ model providers; optional DeTars credits cover official models if you would rather not manage keys. Memory stays on your own disk, and when you use a cloud model, the task inputs it needs are sent to that provider.",
    listSep: ", ",
    listLast: " and "
  },
  "zh": {
    macArm: "Apple 芯片的 macOS",
    macIntel: "Intel 芯片的 macOS",
    win: "Windows 10/11 x64",
    lead: "DeTars 是一款桌面应用，目前提供 {ready} 版本",
    soon: "，{soon} 版本即将推出",
    soonOne: "，{soon} 版本即将推出",
    rest: "。用你自己的 API 密钥（支持 20 多家模型服务商）免费使用；不想管理密钥，也可以购买 DeTars 积分使用官方模型。记忆存在你自己的电脑上；使用云端模型时，任务需要的内容会发送给对应的服务商。",
    listSep: "、",
    listLast: "、"
  },
  "zh-Hant": {
    macArm: "Apple 晶片的 macOS",
    macIntel: "Intel 晶片的 macOS",
    win: "Windows 10/11 x64",
    lead: "DeTars 是一款桌面應用程式，目前提供 {ready} 版本",
    soon: "，{soon} 版本即將推出",
    soonOne: "，{soon} 版本即將推出",
    rest: "。用你自己的 API 金鑰（支援 20 多家模型服務商）免費使用；不想管理金鑰，也可以購買 DeTars 點數使用官方模型。記憶存在你自己的電腦上；使用雲端模型時，任務需要的內容會傳送給對應的服務商。",
    listSep: "、",
    listLast: "、"
  },
  "ja": {
    macArm: "Apple silicon 搭載の macOS",
    macIntel: "Intel 搭載の macOS",
    win: "Windows 10/11（x64）",
    lead: "DeTars はデスクトップアプリです。現在 {ready} で利用できます",
    soon: "。{soon} は近日公開予定です",
    soonOne: "。{soon} は近日公開予定です",
    rest: "。20 以上のモデル提供元の API キーを使って無料で利用できます。キーを管理したくない場合は、DeTars クレジットで公式モデルを利用することもできます。記憶は自分のディスクに保存されます。クラウドモデルを使うと、タスクに必要な入力はその提供元に送信されます。",
    listSep: "、",
    listLast: "、"
  },
  "fr": {
    macArm: "macOS sur puce Apple",
    macIntel: "macOS sur processeur Intel",
    win: "Windows 10/11 (x64)",
    lead: "DeTars est une application de bureau, disponible dès aujourd’hui pour {ready}",
    soon: " ; prise en charge de {soon} à venir",
    soonOne: " ; prise en charge de {soon} à venir",
    rest: ". L’application est gratuite avec vos propres clés API auprès de plus de 20 fournisseurs de modèles ; vous pouvez aussi acheter des crédits DeTars pour utiliser les modèles officiels si vous préférez ne pas gérer de clés. La mémoire reste sur votre propre disque et, lorsque vous utilisez un modèle cloud, les données nécessaires à la tâche sont envoyées au fournisseur correspondant.",
    listSep: ", ",
    listLast: " et "
  },
  "es": {
    macArm: "macOS con Apple silicon",
    macIntel: "macOS con Intel",
    win: "Windows 10/11 (x64)",
    lead: "DeTars es una aplicación de escritorio, disponible hoy para {ready}",
    soon: "; {soon} llegarán pronto",
    soonOne: "; {soon} llegará pronto",
    rest: ". Es gratuita con tus propias claves API de más de 20 proveedores de modelos; si prefieres no gestionar claves, puedes usar créditos DeTars opcionales para los modelos oficiales. La memoria permanece en tu propio disco y, cuando usas un modelo en la nube, los datos de la tarea que necesita se envían a ese proveedor.",
    listSep: ", ",
    listLast: " y "
  },
  "ko": {
    macArm: "Apple silicon 탑재 macOS",
    macIntel: "Intel 탑재 macOS",
    win: "Windows 10/11 (x64)",
    lead: "DeTars는 현재 {ready}용으로 제공되는 데스크톱 앱입니다",
    soon: ". {soon} 버전은 곧 출시됩니다",
    soonOne: ". {soon} 버전은 곧 출시됩니다",
    rest: ". 20곳 이상의 모델 제공업체에서 발급받은 자체 API 키로 무료로 사용할 수 있습니다. 키를 직접 관리하고 싶지 않다면 DeTars 크레딧을 구매해 공식 모델을 사용할 수도 있습니다. 기억은 내 디스크에 남으며, 클라우드 모델을 사용할 때는 작업에 필요한 입력이 해당 제공업체로 전송됩니다.",
    listSep: ", ",
    listLast: " 및 "
  },
  "pt-BR": {
    macArm: "macOS com Apple silicon",
    macIntel: "macOS com Intel",
    win: "Windows 10/11 (x64)",
    lead: "O DeTars é um aplicativo para desktop, disponível hoje para {ready}",
    soon: "; em breve para {soon}",
    soonOne: "; em breve para {soon}",
    rest: ". É gratuito com suas próprias chaves de API de mais de 20 provedores de modelos; se preferir não gerenciar chaves, você pode usar créditos DeTars para acessar os modelos oficiais. A memória fica no seu próprio disco e, quando você usa um modelo na nuvem, os dados de entrada necessários à tarefa são enviados ao respectivo provedor.",
    listSep: ", ",
    listLast: " e "
  },
  "de": {
    macArm: "macOS mit Apple-Chip",
    macIntel: "macOS mit Intel-Chip",
    win: "Windows 10/11 (x64)",
    lead: "DeTars ist eine Desktop-App und heute für {ready} verfügbar",
    soon: "; {soon} folgen in Kürze",
    soonOne: "; {soon} folgt in Kürze",
    rest: ". Mit deinen eigenen API-Schlüsseln von über 20 Modellanbietern ist DeTars kostenlos; optional kannst du DeTars-Guthaben für offizielle Modelle nutzen, wenn du keine Schlüssel verwalten möchtest. Erinnerungen bleiben auf deinem eigenen Laufwerk; wenn du ein Cloud-Modell nutzt, werden die benötigten Aufgabeneingaben an den jeweiligen Anbieter gesendet.",
    listSep: ", ",
    listLast: " und "
  }
};

/** The Switch column: entry cards on /switch and the "read next" list under each column article.
 * Only locales whose column articles exist are listed; the others show the questions alone. */
export type SwitchLane = "already" | "goal" | "why";
export type SwitchColumnCopy = {
  name: string;
  tagline: string;
  ask: string;
  lanes: Record<SwitchLane, { title: string; note: string }>;
  /** "{n}": number of questions listed under the column. */
  questions: string;
  readNext: string;
  home: string;
  /** "{n}": minutes to read an article. */
  minutes: string;
};

export const switchLanes: readonly SwitchLane[] = ["already", "goal", "why"];

/** Reading time from the article text: CJK characters at about 400 a minute, other words at about 220. */
export function readingMinutes(markdown: string): number {
  const text = markdown.replace(/<[^>]+>/g, " ").replace(/\]\([^)]*\)/g, "]");
  const cjk = (text.match(/[\u3400-\u9fff\uf900-\ufaff]/g) ?? []).length;
  const words = (text.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, " ").match(/[A-Za-z0-9]+/g) ?? []).length;
  return Math.max(1, Math.round(cjk / 400 + words / 220));
}

export const switchColumnCopy: Partial<Record<Locale, SwitchColumnCopy>> = {
  "zh": {
    name: "Switch 专栏",
    tagline: "当你的 AI 成为一支团队，什么会发生改变？",
    ask: "你为什么来到这里？",
    lanes: {
      already: { title: "我已经在用其他 AI。", note: "我想知道，DeTars 到底多了什么。" },
      goal: { title: "我有一件很想做成的事。", note: "我想看看，这支团队能怎样帮助我。" },
      why: { title: "我想了解你们为什么这样设计 AI。", note: "我对这背后的想法感兴趣。" }
    },
    questions: "{n} 个具体问题",
    readNext: "接着读",
    home: "回到 Switch 首页",
    minutes: "约 {n} 分钟"
  }
};
