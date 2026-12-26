// Single-URL pages: pick the translation in the browser, not at build time.
export const notFoundCopy = {
  en: { title: "Page not found", message: "The page you were looking for moved or never existed.", home: "Back home" },
  zh: { title: "找不到页面", message: "你要访问的页面可能已移动或不存在。", home: "返回首页" },
  "zh-Hant": { title: "找不到頁面", message: "你要瀏覽的頁面可能已移動或不存在。", home: "返回首頁" },
  ja: { title: "ページが見つかりません", message: "お探しのページは移動したか、存在しません。", home: "ホームに戻る" },
  fr: { title: "Page introuvable", message: "La page que vous recherchez a été déplacée ou n’existe pas.", home: "Retour à l’accueil" },
  es: { title: "Página no encontrada", message: "La página que buscas ha cambiado de ubicación o no existe.", home: "Volver al inicio" },
  ko: { title: "페이지를 찾을 수 없습니다", message: "찾으시는 페이지가 이동했거나 존재하지 않습니다.", home: "홈으로 돌아가기" },
  "pt-BR": { title: "Página não encontrada", message: "A página que você procura mudou de endereço ou não existe.", home: "Voltar ao início" },
  de: { title: "Seite nicht gefunden", message: "Die gesuchte Seite wurde verschoben oder existiert nicht.", home: "Zur Startseite" },
  it: { title: "Pagina non trovata", message: "La pagina che cerchi è stata spostata o non esiste.", home: "Torna alla home" },
  ar: { title: "لم نعثر على الصفحة", message: "ربما نُقلت الصفحة التي تبحث عنها أو أنها غير موجودة.", home: "العودة إلى الصفحة الرئيسية" },
  hi: { title: "पेज नहीं मिला", message: "आप जिस पेज को ढूँढ रहे हैं, उसका पता बदल गया है या वह मौजूद नहीं है।", home: "होम पेज पर लौटें" },
  "es-419": { title: "No encontramos la página", message: "La página que buscas cambió de dirección o no existe.", home: "Ir al inicio" }
};

type Language = keyof typeof notFoundCopy;
export const languageTags: Record<string, Language> = {
  ...Object.fromEntries(Object.keys(notFoundCopy).map(key => [key.toLowerCase(), key])),
  pt: "pt-BR", "zh-tw": "zh-Hant", "zh-hk": "zh-Hant", "zh-mo": "zh-Hant"
};
for (const region of "ar bo br bz cl co cr cu do ec gt hn mx ni pa pe pr py sv us uy ve".split(" ")) {
  languageTags[`es-${region}`] = "es-419";
}

// Only pass locales accepted by Paddle.Initialize.
export const paddleLocales = { zh: "zh-Hans", "zh-Hant": "zh-TW", hi: "en", "es-419": "es" };

export const payCopy = {
  en: {
    title: "Buy DeTars credits",
    loading: "Opening checkout…",
    missing: "This page completes a DeTars credits purchase. Please start your purchase from the DeTars app.",
    open: "Open checkout",
    closed: "Checkout was closed before payment.",
    done: "Payment received. Credits usually arrive within seconds — check your balance in the DeTars app.",
    error: "Checkout could not be loaded. Please try again, or start a new purchase from the app.",
    scriptError: "The payment component could not be loaded. Check your connection and reload.",
    note: "Payments are processed by Paddle. DeTars credits can only be used in the DeTars app; they are non-transferable and not redeemable for cash.",
    sandbox: "(Test environment — no real charge)"
  },
  zh: {
    title: "购买 DeTars 积分",
    loading: "正在打开付款窗口…",
    missing: "这个页面用于完成 DeTars 积分付款，请从 DeTars App 内发起购买。",
    open: "打开付款窗口",
    closed: "付款窗口已关闭，尚未付款。",
    done: "付款成功。积分通常在几秒内到账，请回到 DeTars App 查看余额。",
    error: "付款窗口加载失败，请稍后重试；如多次失败，请在 App 内重新发起购买。",
    scriptError: "无法加载付款组件，请检查网络后刷新页面。",
    note: "付款由 Paddle 处理。DeTars 积分仅能在 DeTars App 内使用，不可转让，不可兑现。",
    sandbox: "（测试环境：不会产生真实扣款）"
  },
  "zh-Hant": {
    title: "購買 DeTars 點數",
    loading: "正在開啟付款視窗…",
    missing: "此頁面用於完成 DeTars 點數付款。請先在 DeTars 應用程式內開始購買。",
    open: "開啟付款視窗",
    closed: "付款視窗已關閉，尚未付款。",
    done: "付款成功。點數通常會在幾秒內入帳，請回到 DeTars 應用程式查看餘額。",
    error: "無法開啟付款視窗，請稍後再試，或在應用程式內重新購買。",
    scriptError: "無法載入付款元件，請檢查網路連線後重新整理頁面。",
    note: "付款由 Paddle 處理。DeTars 點數僅限在 DeTars 應用程式內使用，不可轉讓或兌換現金。",
    sandbox: "（測試環境，不會實際扣款）"
  },
  ja: {
    title: "DeTars クレジットを購入",
    loading: "決済画面を開いています…",
    missing: "ここは DeTars クレジットの決済ページです。購入手続きは DeTars アプリから開始してください。",
    open: "決済画面を開く",
    closed: "お支払いが完了する前に決済画面が閉じられました。",
    done: "お支払いが完了しました。通常、数秒以内にクレジットが反映されます。DeTars アプリで残高をご確認ください。",
    error: "決済画面を読み込めませんでした。もう一度試すか、アプリで購入手続きをやり直してください。",
    scriptError: "決済機能を読み込めませんでした。接続を確認し、ページを再読み込みしてください。",
    note: "決済は Paddle が処理します。DeTars クレジットは DeTars アプリ内でのみ利用でき、譲渡や換金はできません。",
    sandbox: "（テスト環境のため、実際の請求は発生しません）"
  },
  fr: {
    title: "Acheter des crédits DeTars",
    loading: "Ouverture de la fenêtre de paiement…",
    missing: "Cette page permet de finaliser l’achat de crédits DeTars. Commencez votre achat dans l’application DeTars.",
    open: "Ouvrir la fenêtre de paiement",
    closed: "La fenêtre a été fermée avant le paiement.",
    done: "Paiement reçu. Les crédits sont généralement ajoutés en quelques secondes. Consultez votre solde dans l’application DeTars.",
    error: "Impossible d’ouvrir la fenêtre de paiement. Réessayez ou recommencez l’achat dans l’application.",
    scriptError: "Impossible de charger le module de paiement. Vérifiez votre connexion et actualisez la page.",
    note: "Paddle traite les paiements. Les crédits DeTars sont utilisables uniquement dans l’application DeTars. Ils ne peuvent être ni transférés ni échangés contre de l’argent.",
    sandbox: "(Environnement de test : aucun débit réel)"
  },
  es: {
    title: "Comprar créditos de DeTars",
    loading: "Abriendo la ventana de pago…",
    missing: "Esta página sirve para finalizar la compra de créditos de DeTars. Inicia la compra desde la aplicación de DeTars.",
    open: "Abrir la ventana de pago",
    closed: "La ventana se cerró antes de realizar el pago.",
    done: "Pago recibido. Los créditos suelen abonarse en unos segundos. Consulta tu saldo en la aplicación de DeTars.",
    error: "No se pudo abrir la ventana de pago. Inténtalo de nuevo o reinicia la compra desde la aplicación.",
    scriptError: "No se pudo cargar el módulo de pago. Comprueba tu conexión y vuelve a cargar la página.",
    note: "Paddle procesa los pagos. Los créditos de DeTars solo se pueden usar en la aplicación de DeTars. No se pueden transferir ni canjear por dinero.",
    sandbox: "(Entorno de pruebas: no se realizará ningún cargo real)"
  },
  ko: {
    title: "DeTars 크레딧 구매",
    loading: "결제 창을 여는 중…",
    missing: "DeTars 크레딧 구매를 완료하는 페이지입니다. DeTars 앱에서 구매를 시작해 주세요.",
    open: "결제 창 열기",
    closed: "결제 전에 창이 닫혔습니다.",
    done: "결제가 완료되었습니다. 크레딧은 보통 몇 초 안에 지급됩니다. DeTars 앱에서 잔액을 확인해 주세요.",
    error: "결제 창을 열 수 없습니다. 다시 시도하거나 앱에서 구매를 다시 시작해 주세요.",
    scriptError: "결제 모듈을 불러올 수 없습니다. 네트워크 연결을 확인한 후 페이지를 새로고침해 주세요.",
    note: "결제는 Paddle에서 처리합니다. DeTars 크레딧은 DeTars 앱에서만 사용할 수 있으며 양도하거나 현금으로 교환할 수 없습니다.",
    sandbox: "(테스트 환경에서는 실제 요금이 청구되지 않습니다.)"
  },
  "pt-BR": {
    title: "Comprar créditos do DeTars",
    loading: "Abrindo a janela de pagamento…",
    missing: "Esta página conclui a compra de créditos do DeTars. Inicie a compra pelo app do DeTars.",
    open: "Abrir janela de pagamento",
    closed: "A janela foi fechada antes do pagamento.",
    done: "Pagamento recebido. Os créditos costumam aparecer em poucos segundos. Confira seu saldo no app do DeTars.",
    error: "Não foi possível abrir a janela de pagamento. Tente novamente ou reinicie a compra pelo app.",
    scriptError: "Não foi possível carregar o módulo de pagamento. Verifique sua conexão e recarregue a página.",
    note: "A Paddle processa os pagamentos. Os créditos do DeTars só podem ser usados no app do DeTars e não podem ser transferidos nem trocados por dinheiro.",
    sandbox: "(Ambiente de teste: nenhuma cobrança real será feita)"
  },
  de: {
    title: "DeTars-Guthaben kaufen",
    loading: "Zahlungsfenster wird geöffnet…",
    missing: "Hier schließt du den Kauf von DeTars-Guthaben ab. Starte den Kauf in der DeTars-App.",
    open: "Zahlungsfenster öffnen",
    closed: "Das Fenster wurde vor der Zahlung geschlossen.",
    done: "Zahlung erhalten. Die Gutschrift erfolgt meist innerhalb weniger Sekunden. Prüfe dein Guthaben in der DeTars-App.",
    error: "Das Zahlungsfenster konnte nicht geöffnet werden. Versuche es erneut oder starte den Kauf in der App neu.",
    scriptError: "Das Zahlungsmodul konnte nicht geladen werden. Prüfe deine Verbindung und lade die Seite neu.",
    note: "Paddle wickelt die Zahlung ab. DeTars-Guthaben ist nur in der DeTars-App nutzbar, nicht übertragbar und nicht in Bargeld einlösbar.",
    sandbox: "(Testumgebung – es wird kein Geld abgebucht)"
  },
  it: {
    title: "Acquista crediti DeTars",
    loading: "Apertura della finestra di pagamento…",
    missing: "Questa pagina serve a completare l’acquisto di crediti DeTars. Avvia l’acquisto dall’app DeTars.",
    open: "Apri la finestra di pagamento",
    closed: "La finestra è stata chiusa prima del pagamento.",
    done: "Pagamento ricevuto. I crediti vengono solitamente aggiunti entro pochi secondi. Controlla il saldo nell’app DeTars.",
    error: "Impossibile aprire la finestra di pagamento. Riprova o riavvia l’acquisto dall’app.",
    scriptError: "Impossibile caricare il modulo di pagamento. Verifica la connessione e ricarica la pagina.",
    note: "Paddle gestisce i pagamenti. I crediti DeTars si possono usare solo nell’app DeTars e non si possono trasferire né convertire in denaro.",
    sandbox: "(Ambiente di prova: nessun addebito reale)"
  },
  ar: {
    title: "شراء أرصدة DeTars",
    loading: "جارٍ فتح نافذة الدفع…",
    missing: "هذه الصفحة مخصصة لإتمام شراء أرصدة DeTars. ابدأ عملية الشراء من تطبيق DeTars.",
    open: "فتح نافذة الدفع",
    closed: "أُغلقت النافذة قبل إتمام الدفع.",
    done: "تم استلام الدفعة. تُضاف الأرصدة عادةً خلال ثوانٍ. تحقق من رصيدك في تطبيق DeTars.",
    error: "تعذّر فتح نافذة الدفع. حاول مجددًا أو ابدأ عملية شراء جديدة من التطبيق.",
    scriptError: "تعذّر تحميل مكوّن الدفع. تحقق من اتصالك بالإنترنت وأعد تحميل الصفحة.",
    note: "تتولى Paddle معالجة المدفوعات. لا يمكن استخدام أرصدة DeTars إلا في تطبيق DeTars، ولا يمكن تحويلها إلى شخص آخر أو استبدالها بنقود.",
    sandbox: "(بيئة اختبار — لن يُخصم أي مبلغ فعلي)"
  },
  hi: {
    title: "DeTars क्रेडिट खरीदें",
    loading: "भुगतान विंडो खुल रही है…",
    missing: "इस पेज पर DeTars क्रेडिट की खरीद पूरी होती है। खरीदारी DeTars ऐप से शुरू करें।",
    open: "भुगतान विंडो खोलें",
    closed: "भुगतान से पहले विंडो बंद हो गई।",
    done: "भुगतान मिल गया है। आम तौर पर कुछ ही सेकंड में क्रेडिट जुड़ जाते हैं। DeTars ऐप में अपना बैलेंस देखें।",
    error: "भुगतान विंडो नहीं खुल सकी। फिर से कोशिश करें या ऐप से खरीदारी दोबारा शुरू करें।",
    scriptError: "भुगतान मॉड्यूल लोड नहीं हो सका। अपना इंटरनेट कनेक्शन जाँचें और पेज दोबारा लोड करें।",
    note: "भुगतान की प्रक्रिया Paddle संभालता है। DeTars क्रेडिट सिर्फ़ DeTars ऐप में इस्तेमाल किए जा सकते हैं। इन्हें किसी और को नहीं दिया जा सकता और न ही नकद में बदला जा सकता है।",
    sandbox: "(परीक्षण मोड — कोई वास्तविक शुल्क नहीं लगेगा)"
  },
  "es-419": {
    title: "Comprar créditos de DeTars",
    loading: "Abriendo la ventana de pago…",
    missing: "Esta página te permite completar tu compra de créditos de DeTars. Inicia la compra desde la app de DeTars.",
    open: "Abrir ventana de pago",
    closed: "La ventana se cerró antes de completar el pago.",
    done: "Recibimos tu pago. Los créditos suelen aparecer en unos segundos. Revisa tu saldo en la app de DeTars.",
    error: "No pudimos abrir la ventana de pago. Vuelve a intentarlo o inicia otra compra desde la app.",
    scriptError: "No pudimos cargar el módulo de pago. Revisa tu conexión y vuelve a cargar la página.",
    note: "Paddle procesa los pagos. Solo puedes usar los créditos de DeTars en la app de DeTars. No se pueden transferir ni cambiar por efectivo.",
    sandbox: "(Entorno de prueba: no se hará ningún cobro real)"
  }
} satisfies Record<Language, Record<"title" | "loading" | "missing" | "open" | "closed" | "done" | "error" | "scriptError" | "note" | "sandbox", string>>;
