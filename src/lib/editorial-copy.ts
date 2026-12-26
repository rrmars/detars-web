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
  it: { facts: "DeTars in breve", download: "Scarica DeTars", pricing: "Prezzi", faq: "Domande frequenti", switchIndex: "Conviene cambiare?", moreInGroup: "Domande simili", allQuestions: "Tutte le 19 domande", moreStories: "Altre storie", originalStory: "Una storia originale di DeTars.", alsoIn: "Disponibile anche in", storyKicker: "Storie di DeTars", guideKicker: "Conviene cambiare?" },
  ar: { facts: "لمحة عن DeTars", download: "تنزيل DeTars", pricing: "الأسعار", faq: "الأسئلة الشائعة", switchIndex: "هل أغيّر أداتي؟", moreInGroup: "أسئلة مشابهة", allQuestions: "عرض الأسئلة الـ19 كلها", moreStories: "المزيد من القصص", originalStory: "قصة أصلية من DeTars.", alsoIn: "متوفرة أيضًا باللغات التالية", storyKicker: "قصص DeTars", guideKicker: "هل أغيّر أداتي؟" },
  hi: { facts: "एक नज़र में DeTars", download: "DeTars डाउनलोड करें", pricing: "कीमतें", faq: "अक्सर पूछे जाने वाले सवाल", switchIndex: "क्या मैं बदलूँ?", moreInGroup: "ऐसे ही और सवाल", allQuestions: "सभी 19 सवाल देखें", moreStories: "और कहानियाँ", originalStory: "DeTars की एक मौलिक कहानी।", alsoIn: "इन भाषाओं में भी उपलब्ध", storyKicker: "DeTars की कहानियाँ", guideKicker: "क्या मैं बदलूँ?" },
  "es-419": { facts: "DeTars de un vistazo", download: "Descargar DeTars", pricing: "Precios", faq: "Preguntas frecuentes", switchIndex: "¿Me conviene cambiar?", moreInGroup: "Preguntas similares", allQuestions: "Ver las 19 preguntas", moreStories: "Más historias", originalStory: "Una historia original de DeTars.", alsoIn: "También disponible en", storyKicker: "Historias de DeTars", guideKicker: "¿Me conviene cambiar?" },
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
  it: {
    macArm: "macOS su Mac con chip Apple",
    macIntel: "macOS su Mac con processore Intel",
    win: "Windows 10/11 (x64)",
    lead: "DeTars è un’app desktop già disponibile per {ready}",
    soon: "; presto sarà disponibile anche per {soon}",
    soonOne: "; presto sarà disponibile anche per {soon}",
    rest: ". Puoi usare DeTars gratuitamente con le tue chiavi API di oltre 20 fornitori di modelli. Se preferisci non gestire le chiavi, puoi usare i crediti DeTars per accedere ai modelli ufficiali. La memoria resta sul tuo disco. Quando scegli un modello nel cloud, il suo fornitore riceve i dati necessari per svolgere il compito.",
    listSep: ", ",
    listLast: " e "
  },
  ar: {
    macArm: "macOS على أجهزة ماك المزودة بشرائح Apple",
    macIntel: "macOS على أجهزة ماك المزودة بمعالجات Intel",
    win: "\u2066Windows 10/11 (x64)\u2069",
    lead: "DeTars تطبيق لسطح المكتب متاح حاليًا لأنظمة {ready}",
    soon: "، وسيدعم قريبًا {soon}",
    soonOne: "، وسيدعم قريبًا {soon}",
    rest: ". يمكنك استخدام DeTars مجانًا بمفاتيح API الخاصة بك من أكثر من 20 مزوّدًا للنماذج. وإذا كنت تفضّل عدم إدارة المفاتيح، يمكنك استخدام رصيد DeTars للوصول إلى النماذج الرسمية. تبقى الذاكرة على قرص جهازك. وعند استخدام نموذج سحابي، تُرسَل إلى مزوّده البيانات التي يحتاجها لإنجاز المهمة.",
    listSep: "، ",
    listLast: " و"
  },
  hi: {
    macArm: "Apple चिप वाले Mac पर macOS",
    macIntel: "Intel प्रोसेसर वाले Mac पर macOS",
    win: "Windows 10/11 (x64)",
    lead: "DeTars एक डेस्कटॉप ऐप है। यह अभी {ready} के लिए उपलब्ध है",
    soon: " और जल्द ही {soon} पर भी चलेगा",
    soonOne: " और जल्द ही {soon} पर भी चलेगा",
    rest: "। 20 से ज़्यादा मॉडल प्रदाताओं की अपनी API कुंजियों के साथ आप DeTars मुफ़्त में इस्तेमाल कर सकते हैं। अगर आप कुंजियाँ नहीं संभालना चाहते, तो आधिकारिक मॉडलों के लिए DeTars क्रेडिट का इस्तेमाल कर सकते हैं। मेमोरी आपके कंप्यूटर की डिस्क पर ही रहती है। क्लाउड मॉडल इस्तेमाल करने पर काम के लिए ज़रूरी डेटा उस मॉडल के प्रदाता को भेजा जाता है।",
    listSep: ", ",
    listLast: " और "
  },
  "es-419": {
    macArm: "macOS en equipos con chip de Apple",
    macIntel: "macOS en equipos con procesador Intel",
    win: "Windows 10/11 (x64)",
    lead: "DeTars es una aplicación de escritorio que ya puedes usar en {ready}",
    soon: "; pronto estará disponible también para {soon}",
    soonOne: "; pronto estará disponible también para {soon}",
    rest: ". Puedes usar DeTars gratis con tus propias claves de API de más de 20 proveedores de modelos. Si prefieres no administrar claves, puedes usar créditos de DeTars para acceder a los modelos oficiales. La memoria se guarda en el disco de tu computadora. Cuando usas un modelo en la nube, su proveedor recibe los datos necesarios para realizar la tarea.",
    listSep: ", ",
    listLast: " y "
  },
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

/** Reading time from the article text: Han characters at about 400 a minute; kana, which are phonetic and
 * short, at about 800 (so mixed Japanese lands near the usual 600 characters a minute); words of every other
 * script (Latin with accents, Hangul, digits) at about 220. */
export function readingMinutes(markdown: string): number {
  const text = markdown.replace(/<[^>]+>/g, " ").replace(/\]\([^)]*\)/g, "]");
  const han = /\p{Script=Han}/gu;
  const kana = /[\p{Script=Hiragana}\p{Script=Katakana}ー]/gu;
  const hanCount = (text.match(han) ?? []).length;
  const kanaCount = (text.match(kana) ?? []).length;
  const words = (text.replace(han, " ").replace(kana, " ").match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’-]*/gu) ?? []).length;
  return Math.max(1, Math.round(hanCount / 400 + kanaCount / 800 + words / 220));
}

export const switchColumnCopy: Partial<Record<Locale, SwitchColumnCopy>> = {
  it: {
    name: "Rubrica Switch",
    tagline: "Che cosa cambia quando la tua IA diventa una squadra?",
    ask: "Cosa ti porta qui?",
    lanes: {
      already: { title: "Uso già altri strumenti di IA.", note: "Voglio capire cosa offre DeTars in più." },
      goal: { title: "Ho un progetto che mi sta a cuore.", note: "Voglio vedere come questa squadra può aiutarmi a realizzarlo." },
      why: { title: "Perché avete progettato l’IA così?", note: "Mi interessano le idee alla base di queste scelte." }
    },
    questions: "{n} domande concrete",
    readNext: "Continua a leggere",
    home: "Torna alla rubrica Switch",
    minutes: "Circa {n} min di lettura"
  },
  ar: {
    name: "سلسلة Switch",
    tagline: "ما الذي يتغيّر حين يتحوّل الذكاء الاصطناعي الذي تستخدمه إلى فريق؟",
    ask: "ما الذي جاء بك إلى هنا؟",
    lanes: {
      already: { title: "أستخدم بالفعل أدوات ذكاء اصطناعي أخرى.", note: "أريد أن أعرف ما الذي يضيفه DeTars إلى ما لديّ." },
      goal: { title: "لديّ هدف يهمّني تحقيقه.", note: "أريد أن أرى كيف يمكن لهذا الفريق مساعدتي." },
      why: { title: "لماذا صمّمتم الذكاء الاصطناعي بهذه الطريقة؟", note: "تهمّني الأفكار التي تقف وراء هذه الخيارات." }
    },
    questions: "{n} سؤالًا عمليًا",
    readNext: "اقرأ أيضًا",
    home: "العودة إلى سلسلة Switch",
    minutes: "وقت القراءة التقريبي بالدقائق: {n}"
  },
  hi: {
    name: "Switch लेखमाला",
    tagline: "जब आपका AI एक टीम बन जाता है, तो क्या बदलता है?",
    ask: "आप यहाँ क्या जानने आए हैं?",
    lanes: {
      already: { title: "मैं पहले से दूसरे AI टूल इस्तेमाल करता हूँ।", note: "मुझे जानना है कि DeTars में और क्या मिलता है।" },
      goal: { title: "मेरे मन में एक काम है जिसे मैं ज़रूर पूरा करना चाहता हूँ।", note: "मुझे देखना है कि यह टीम मेरी मदद कैसे कर सकती है।" },
      why: { title: "आपने AI को इस तरह क्यों बनाया?", note: "मुझे इसके पीछे की सोच समझनी है।" }
    },
    questions: "काम से जुड़े {n} सवाल",
    readNext: "आगे पढ़ें",
    home: "Switch लेखमाला पर लौटें",
    minutes: "पढ़ने में करीब {n} मिनट"
  },
  "es-419": {
    name: "Columna Switch",
    tagline: "¿Qué cambia cuando tu IA se convierte en un equipo?",
    ask: "¿Qué te trae por aquí?",
    lanes: {
      already: { title: "Ya uso otras herramientas de IA.", note: "Quiero saber qué más me ofrece DeTars." },
      goal: { title: "Tengo un proyecto que de verdad quiero sacar adelante.", note: "Quiero ver cómo puede ayudarme este equipo." },
      why: { title: "Quiero entender por qué diseñaron la IA así.", note: "Me interesan las ideas detrás de esas decisiones." }
    },
    questions: "{n} preguntas concretas",
    readNext: "Sigue leyendo",
    home: "Volver al inicio de la columna Switch",
    minutes: "Aprox. {n} min de lectura"
  },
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
  },
  "en": {
    name: "The Switch Column",
    tagline: "When your AI becomes a team, what changes?",
    ask: "What brings you here?",
    lanes: {
      already: { title: "I already use other AIs.", note: "I want to know what DeTars actually adds." },
      goal: { title: "There’s something I really want to get done.", note: "I want to see how this team could help me." },
      why: { title: "I want to know why you design AI this way.", note: "I’m curious about the thinking behind it." }
    },
    questions: "{n} specific questions",
    readNext: "Read next",
    home: "Back to Switch home",
    minutes: "About {n} min read"
  },
  "zh-Hant": {
    name: "Switch 專欄",
    tagline: "當你的 AI 成為一支團隊，什麼會發生改變？",
    ask: "你為什麼來到這裡？",
    lanes: {
      already: { title: "我已經在用其他 AI。", note: "我想知道，DeTars 到底多了什麼。" },
      goal: { title: "我有一件很想做成的事。", note: "我想看看，這支團隊能怎樣幫助我。" },
      why: { title: "我想了解你們為什麼這樣設計 AI。", note: "我對這背後的想法感興趣。" }
    },
    questions: "{n} 個具體問題",
    readNext: "接著讀",
    home: "回到 Switch 首頁",
    minutes: "約 {n} 分鐘"
  },
  "ja": {
    name: "Switch コラム",
    tagline: "AI がチームになったら、何が変わるのか？",
    ask: "あなたがここに来た理由は？",
    lanes: {
      already: { title: "もうほかの AI を使っています。", note: "DeTars で何が増えるのか、知りたい。" },
      goal: { title: "どうしても形にしたいことがあります。", note: "このチームがどう力になってくれるのか、見てみたい。" },
      why: { title: "なぜこういう AI の作り方をするのか、知りたい。", note: "その背景にある考え方に興味があります。" }
    },
    questions: "{n} の具体的な問い",
    readNext: "続けて読む",
    home: "Switch のトップに戻る",
    minutes: "約 {n} 分"
  },
  "fr": {
    name: "La chronique Switch",
    tagline: "Quand votre IA devient une équipe, qu’est-ce qui change ?",
    ask: "Qu’est-ce qui vous amène ici ?",
    lanes: {
      already: { title: "J’utilise déjà d’autres IA.", note: "Je veux savoir ce que DeTars apporte de plus." },
      goal: { title: "J’ai quelque chose que je tiens vraiment à réussir.", note: "Je veux voir comment cette équipe peut m’aider." },
      why: { title: "Je veux comprendre pourquoi vous concevez l’IA ainsi.", note: "Les idées derrière tout ça m’intéressent." }
    },
    questions: "{n} questions concrètes",
    readNext: "À lire ensuite",
    home: "Retour à l’accueil de Switch",
    minutes: "Environ {n} min"
  },
  "es": {
    name: "Columna Switch",
    tagline: "Cuando tu IA se convierte en un equipo, ¿qué cambia?",
    ask: "¿Qué te trae por aquí?",
    lanes: {
      already: { title: "Ya uso otras IA.", note: "Quiero saber qué aporta DeTars que no tenga ya." },
      goal: { title: "Hay algo que quiero sacar adelante.", note: "Quiero ver cómo puede ayudarme este equipo." },
      why: { title: "Quiero entender por qué diseñáis así la IA.", note: "Me interesan las ideas que hay detrás." }
    },
    questions: "{n} preguntas concretas",
    readNext: "Sigue leyendo",
    home: "Volver a la portada de Switch",
    minutes: "Unos {n} minutos"
  },
  "ko": {
    name: "Switch 칼럼",
    tagline: "AI가 하나의 팀이 되면, 무엇이 달라질까요?",
    ask: "어떤 이유로 오셨나요?",
    lanes: {
      already: { title: "이미 다른 AI를 쓰고 있어요.", note: "DeTars에 정확히 뭐가 더 있는지 궁금해요." },
      goal: { title: "꼭 이루고 싶은 일이 있어요.", note: "이 팀이 저를 어떻게 도울 수 있는지 보고 싶어요." },
      why: { title: "왜 AI를 이렇게 설계했는지 알고 싶어요.", note: "그 뒤에 있는 생각이 궁금해요." }
    },
    questions: "구체적인 질문 {n}가지",
    readNext: "이어서 읽기",
    home: "Switch 칼럼 홈으로 돌아가기",
    minutes: "약 {n}분"
  },
  "pt-BR": {
    name: "Coluna Switch",
    tagline: "Quando a sua IA vira uma equipe, o que muda?",
    ask: "O que trouxe você até aqui?",
    lanes: {
      already: { title: "Já uso outras IAs.", note: "Quero saber o que o DeTars tem a mais." },
      goal: { title: "Tenho uma coisa que quero muito tirar do papel.", note: "Quero ver como essa equipe pode me ajudar." },
      why: { title: "Quero entender por que vocês projetam a IA desse jeito.", note: "Tenho curiosidade pelas ideias por trás disso." }
    },
    questions: "{n} perguntas concretas",
    readNext: "Continue lendo",
    home: "Voltar ao início da coluna Switch",
    minutes: "Cerca de {n} min de leitura"
  },
  "de": {
    name: "Switch-Kolumne",
    tagline: "Was ändert sich, wenn deine KI zu einem Team wird?",
    ask: "Warum bist du hier?",
    lanes: {
      already: { title: "Ich nutze schon andere KIs.", note: "Ich will wissen, was DeTars eigentlich mehr kann." },
      goal: { title: "Ich habe etwas, das ich unbedingt schaffen will.", note: "Ich will sehen, wie mir dieses Team dabei helfen kann." },
      why: { title: "Ich will verstehen, warum ihr KI so gestaltet.", note: "Mich interessieren die Gedanken dahinter." }
    },
    questions: "{n} konkrete Fragen",
    readNext: "Weiterlesen",
    home: "Zurück zur Switch-Startseite",
    minutes: "ca. {n} Minuten"
  }
};
