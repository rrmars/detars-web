import { CREDITS_PER_USD, PADDLE_BUYER_TERMS_URL, creditPacks, mailto, type Href, type LegalKey } from "@/lib/legal";
import type { PageContent, Block } from "@/lib/pages";
import { withLocale } from "@/lib/site";

const p = (html: string): Block => ({ type: "p", html });
const list = (...items: string[]): Block => ({ type: "list", items });

export function legalEs(href: Href): Record<LegalKey, PageContent> {
  return spanishLegal(href, "es-ES");
}

export function spanishLegal(href: Href, region: "es-ES" | "es-419"): Record<LegalKey, PageContent> {
  const latam = region === "es-419";
  const computer = latam ? "tu computadora" : "tu ordenador";
  const chargeback = latam ? "contracargo" : "devolución del cargo";
  const updated = "Última actualización: 30 de noviembre de 2026";
  const n = (value: number) => value.toLocaleString(region);
  const link = (route: string, label: string) => `<a href="${href(route)}">${label}</a>`;
  const notice = (route: string) => `Esta página es una traducción. En caso de discrepancia, prevalece la <a href="${withLocale("en", route)}" hreflang="en">versión en inglés</a>.`;
  const buyerTerms = `<a href="${PADDLE_BUYER_TERMS_URL}" rel="noopener" target="_blank">Condiciones de compra de Paddle</a>`;
  const terms = link("/terms", "Condiciones del servicio");
  const privacy = link("/privacy", "Política de privacidad");
  const refund = link("/refund", "Política de reembolsos");
  return {
    pricing: {
      title: "Precios de DeTars | Gratis con tus claves, créditos opcionales",
      description: `DeTars es gratis con tus propias claves de API. Puedes comprar créditos para los modelos oficiales: 1 USD = ${CREDITS_PER_USD} créditos, impuestos incluidos.`,
      kicker: "Precios",
      h1: "Gratis con tus claves. <span class='o'>Créditos si los quieres.</span>",
      updated, notice: notice("/pricing"),
      answer: `DeTars no te cobra nada si usas tus propias claves de API de más de 20 proveedores de modelos. Si prefieres no gestionar claves, puedes comprar créditos de DeTars y usar sus modelos oficiales en la aplicación. 1 USD = ${CREDITS_PER_USD} créditos, impuestos incluidos.`,
      sections: [
        { h2: "Paquetes de créditos", id: "packs", blocks: [
          { type: "table", caption: "Paquetes de créditos de DeTars", head: ["Precio (USD, impuestos incluidos)", "Créditos"], rows: creditPacks.map(({ usd, credits }) => [`$${n(usd)}`, n(credits)]) },
          list(
            `<b>1 USD = ${CREDITS_PER_USD} créditos.</b> La tarifa es la misma para todos los paquetes.`,
            "<b>Impuestos incluidos.</b> Los precios se expresan en dólares estadounidenses e incluyen el impuesto sobre las ventas o el IVA aplicable, que Paddle calcula al pagar.",
            `<b>${latam ? "Vigencia" : "Validez"} de los créditos.</b> Si hay un plazo, lo verás al comprar. Podemos modificar las reglas de los créditos de vez en cuando.`,
            "<b>Los paquetes y precios pueden cambiar.</b> La tabla muestra los paquetes que están a la venta actualmente."
          )
        ] },
        { h2: "Con tus propias claves, siempre gratis", blocks: [
          p("Usa tu clave de API de cualquiera de los más de 20 proveedores de modelos compatibles y DeTars no te cobrará por ello. Pagas directamente al proveedor según tu acuerdo con él. Los créditos están pensados para quienes prefieren usar los modelos oficiales de DeTars sin configurar claves.")
        ] },
        { h2: "Cómo se consumen los créditos", blocks: [list(
          "Cada solicitud a un modelo oficial consume créditos según los tokens que uses, tanto al enviar contenido como al recibir la respuesta. Las tarifas varían según el modelo.",
          `La aplicación muestra el ${latam ? "costo" : "coste"} de cada solicitud en créditos para que sepas en qué los has usado.`,
          "Los modelos oficiales disponibles y sus tarifas pueden cambiar. Los cambios nunca se aplican a solicitudes ya completadas.",
          "Solo puedes usar los créditos en DeTars para los modelos oficiales y otras funciones con precio en créditos. No son dinero: no tienen valor en efectivo ni se pueden retirar, transferir o revender."
        )] },
        { h2: "Cómo comprar créditos", blocks: [p(`No hay tienda ${latam ? "en línea" : "web"}. Compras los créditos en la aplicación DeTars, que abre la página de pago de Paddle. Como vendedor oficial (Merchant of Record), Paddle procesa el pago, gestiona los impuestos y te envía el recibo. Nunca vemos el número de tu tarjeta.`)] },
        { h2: "Reembolsos y condiciones", blocks: [p(`Por lo general, las compras son definitivas y no reembolsables. Consulta nuestra ${refund} para conocer los detalles. Los créditos se rigen por nuestras ${terms}.`)] }
      ],
      cta: { label: "Descarga la aplicación para comprar créditos →", route: "/download" }
    },
    terms: {
      title: "Condiciones del servicio | DeTars",
      description: "Condiciones que rigen el uso de la aplicación, las cuentas y los créditos de DeTars, el servicio de modelos oficiales y este sitio web.",
      kicker: "Información legal", h1: "Condiciones del servicio", doc: true, updated, notice: notice("/terms"),
      answer: "Estas condiciones rigen tu uso de DeTars. Los créditos te permiten pagar por adelantado el uso de los modelos oficiales de DeTars y otras funciones con precio en créditos en la aplicación. No tienen valor en efectivo y cualquier plazo de validez se indica al comprarlos. Las compras suelen ser definitivas. Paddle procesa los pagos como vendedor oficial. Los Servicios y las respuestas de la IA se ofrecen tal cual. Se aplica la legislación de Singapur y las controversias se resuelven mediante arbitraje en Singapur.",
      sections: [
        { h2: "1. Acuerdo", id: "agreement", blocks: [
          p("Estas Condiciones del servicio («Condiciones») constituyen un acuerdo entre tú y DeTars («DeTars» o «nosotros»). Rigen el acceso a la aplicación, las cuentas y los créditos de DeTars, al servicio de modelos oficiales y a este sitio web (en conjunto, los «Servicios»), así como su uso."),
          p("Al acceder a los Servicios o usarlos, aceptas estas Condiciones. Si no las aceptas, no debes acceder a los Servicios ni usarlos.")
        ] },
        { h2: "2. Los Servicios", blocks: [
          p(`DeTars es un asistente de IA de escritorio que se ejecuta en ${computer}. Puedes usarlo con tus propias claves de API de más de 20 proveedores de modelos sin que te cobremos por ello. El uso de esos proveedores se rige por tu acuerdo con cada uno. También puedes comprar créditos de DeTars para usar sus modelos oficiales en la aplicación sin gestionar claves propias.`),
          p(`El uso de la aplicación DeTars por una organización o en su nombre requiere una licencia comercial de pago de DeTars si la organización, junto con sus entidades vinculadas, tiene más de 28 empleados o registró ingresos superiores a ${n(880000)} USD en su último ejercicio fiscal. DeTars determina con criterios razonables si se superan estos umbrales y qué se considera ingreso. Si tienes dudas, escríbenos. Estas organizaciones pueden usar la aplicación gratis hasta que DeTars anuncie oficialmente en este sitio web o en la aplicación que la licencia comercial está a la venta. Podrán seguir usándola gratis durante un periodo de transición de 188 días a partir del anuncio. Después necesitarán una licencia comercial para seguir usándola. Las organizaciones que superen por primera vez alguno de estos umbrales después del anuncio, incluso por una adquisición, dispondrán de un plazo razonable para obtener la licencia. Esto no afecta al uso individual con fines ajenos al trabajo. En estas Condiciones, el uso gratuito se refiere solo a la licencia de uso de la aplicación DeTars. Los créditos, los servicios de modelos oficiales, los Packs y funciones de pago y otros servicios de pago se cobran por separado conforme a sus propios precios y condiciones. La aplicación también está sujeta al acuerdo de licencia que incluye.`),
          p("Algunos Packs y funciones pueden ofrecerse mediante suscripción, pago único o créditos. Antes de comprar verás qué incluyen, el precio y las condiciones de renovación aplicables. Las suscripciones se renuevan automáticamente hasta que las canceles. La cancelación surte efecto al final del periodo de facturación en curso. Podemos modificar o retirar Packs y funciones de pago a nuestra discreción. La compra con pago único te da derecho a usar el Pack mientras sigamos ofreciéndolo.")
        ] },
        { h2: "3. Requisitos y cuentas", id: "account", blocks: [list(
          "Debes tener al menos 16 años para usar los Servicios. Los Servicios no están dirigidos a niños.",
          "Inicias sesión con Google a través de nuestro proveedor de identidad, Auth0 (Okta). Necesitas una cuenta para comprar o usar créditos.",
          "Debes facilitarnos información exacta, incluso al crear una cuenta o ponerte en contacto con nosotros.",
          "Eres responsable de toda la actividad de tu cuenta de DeTars y de mantener segura tu cuenta de Google."
        )] },
        { h2: "4. Créditos de DeTars", id: "credits", blocks: [list(
          `Los créditos se venden en paquetes. 1 USD = ${CREDITS_PER_USD} créditos. Consulta los paquetes disponibles en la ${link("/pricing", "página de precios")}.`,
          `Los créditos se usan de dos formas: (a) para los modelos oficiales de DeTars, con un cargo por solicitud según los tokens que consume el modelo y cuyo ${latam ? "costo" : "coste"} se muestra en la aplicación; y (b) para otras funciones y servicios de pago con precio en créditos, como tareas a precio fijo o paquetes de entregables, cuando los ofrezcamos.`,
          "Cada función con precio en créditos se cobra según la tarifa indicada en la aplicación. El precio puede ser fijo o depender del trabajo realizado. En este último caso, puede que el importe final solo se conozca al terminar la tarea.",
          "Por regla general, no se devuelven los créditos usados, aunque el resultado no cumpla tus expectativas o cambies el alcance de la tarea. Podemos restituirlos a nuestra discreción, por ejemplo, si una tarea falla por un problema nuestro.",
          "Podemos modificar en cualquier momento y a nuestra discreción los paquetes de créditos y sus precios, los modelos oficiales y sus tarifas, así como las funciones con precio en créditos y sus precios. Los cambios nunca afectan a solicitudes o tareas ya completadas.",
          "Los créditos solo se pueden usar en los Servicios.",
          "Los créditos no son dinero. No tienen valor en efectivo ni se pueden retirar, transferir, revender o canjear. Están vinculados a tu cuenta de DeTars.",
          "Si los créditos tienen un plazo de validez, se indica al comprarlos. Podemos cambiar las reglas a nuestra discreción sin acortar el plazo de los créditos ya adquiridos."
        )] },
        { h2: "5. Pagos", id: "payments", blocks: [list(
          "Paddle.com es el vendedor oficial (Merchant of Record) y revendedor de todas las compras. Procesa los pagos y gestiona el impuesto sobre las ventas, el IVA, las facturas y los reembolsos.",
          `Además de estas Condiciones, a cada compra se le aplican las ${buyerTerms}.`,
          "Los precios se expresan en dólares estadounidenses e incluyen el impuesto sobre las ventas o el IVA aplicable, que Paddle calcula al pagar.",
          "Las compras se inician en la aplicación DeTars, que abre la página de pago de Paddle. Nunca vemos ni guardamos el número completo de tu tarjeta.",
          "Podemos limitar las compras, por ejemplo, en cuentas nuevas o para prevenir el fraude.",
          "Podemos rechazar o cancelar cualquier pedido a nuestra discreción, por ejemplo, si sospechamos que hay fraude. Si lo cancelamos antes de entregar lo comprado, se te devolverá el importe pagado."
        )] },
        { h2: latam ? "6. Reembolsos y contracargos" : "6. Reembolsos y devoluciones de cargos", id: "refunds", blocks: [
          p(`Todas las compras son definitivas y no reembolsables, salvo que la ley o las ${buyerTerms} exijan lo contrario. Podemos conceder reembolsos a nuestra discreción. Consulta nuestra ${refund}.`),
          p(`Si se produce ${latam ? "un" : "una"} ${chargeback} o se revierte un pago de otra forma, retiraremos de tu cuenta los créditos correspondientes y podremos suspender tu cuenta e impugnar ${latam ? "el contracargo" : "la devolución"}.`)
        ] },
        { h2: "7. Uso aceptable", id: "acceptable-use", intro: "No debes realizar ni intentar realizar ninguna de estas acciones:", blocks: [list(
          "usar los Servicios para crear, almacenar o difundir contenido ilegal o para realizar actividades ilícitas;",
          "grabar, transcribir o analizar conversaciones ajenas sin el aviso o consentimiento exigido por la ley;",
          "clonar o imitar la voz de una persona sin su permiso o presentar una voz sintética como palabras que esa persona realmente pronunció;",
          "revender o compartir el acceso a los modelos oficiales, nuestra API o tu cuenta (usar los Resultados en tu trabajo o para tus clientes no constituye reventa de acceso);",
          "eludir límites de frecuencia, de compra o de cualquier otro tipo de los Servicios;",
          "atacar, sondear, sobrecargar o interrumpir los Servicios o interferir en el uso que hagan de ellos otros usuarios;",
          "aplicar ingeniería inversa al servicio de modelos oficiales o eludir sus medidas de seguridad o autenticación;",
          "usar el servicio de modelos oficiales para desarrollar modelos de IA que compitan con los oficiales;",
          "usar los Servicios infringiendo las políticas de uso de los proveedores de los modelos oficiales."
        )] },
        { h2: "8. Entradas y Resultados", id: "content", blocks: [
          p("En estas Condiciones, «Entradas» son las instrucciones y demás contenidos que envías a través de los Servicios y «Resultados» son los contenidos generados en respuesta."),
          list(
            "Conservas los derechos que tengas sobre tus Entradas. Nos autorizas a tratarlas y transmitirlas en la medida necesaria para prestar los Servicios, por ejemplo, al proveedor del modelo que genera la respuesta.",
            "En nuestra relación contigo, DeTars te cede todos los derechos, títulos e intereses que pueda tener sobre los Resultados.",
            "Eres responsable de contar con todos los derechos necesarios sobre tus Entradas y del uso que hagas de los Resultados.",
            "Los Resultados pueden no ser únicos. Otros usuarios pueden recibir Resultados similares o idénticos, a los que no se extienden tus derechos."
          )
        ] },
        { h2: "9. Comentarios", blocks: [p("Si nos envías comentarios o sugerencias sobre los Servicios, podemos usarlos libremente para cualquier fin sin asumir obligaciones contigo ni pagarte compensación alguna.")] },
        { h2: "10. Servicios de terceros", blocks: [p("Los Servicios interactúan con servicios de terceros como OpenRouter, los proveedores de los modelos oficiales, aplicaciones de mensajería como Telegram y los proveedores que usas con tus propias claves de API. Su uso se rige por sus propias condiciones y políticas. No respondemos de los servicios de terceros, su disponibilidad ni su contenido.")] },
        { h2: "11. Resultados de la IA y acciones del agente", blocks: [
          p("Los modelos de IA se equivocan. Los Resultados pueden ser inexactos, incompletos o estar desactualizados. El uso que hagas de ellos es de tu exclusiva responsabilidad. Verifica por tu cuenta cualquier información importante antes de basarte en ella."),
          p(`DeTars puede actuar en ${computer}. Según los permisos que le concedas, puede leer, crear, modificar o eliminar archivos, ejecutar comandos y enviar mensajes o datos a otras aplicaciones y servicios. Tú decides a qué puede acceder y eres responsable de revisar las acciones importantes y mantener copias de seguridad de los datos que te importan. En la medida permitida por la ley, DeTars no responde de las pérdidas o daños derivados de acciones realizadas dentro de los permisos concedidos.`),
          p("El Pack de acciones solo ofrece información y registros, no asesoramiento de inversión. El Pack de mascotas no emite diagnósticos ni sustituye a un veterinario autorizado para ejercer.")
        ] },
        { h2: "12. Privacidad", blocks: [p(`Nuestra ${privacy} explica cómo recopilamos, usamos y compartimos datos personales en relación con los Servicios.`)] },
        { h2: "13. Cambios en los Servicios", blocks: [p("Podemos modificar, suspender o dejar de ofrecer cualquier parte de los Servicios, incluidas las funciones, los Packs, los modelos oficiales y sus tarifas, en cualquier momento y a nuestra discreción.")] },
        { h2: "14. Suspensión y terminación", id: "suspension", blocks: [
          p("Podemos suspender o poner fin a tu acceso a todos o parte de los Servicios en cualquier momento, con o sin previo aviso, si consideramos que has incumplido estas Condiciones o las políticas de uso de los proveedores de los modelos oficiales; en casos de fraude, abuso o devolución de cargos; cuando sea necesario para cumplir la ley; o para proteger los Servicios o a otros usuarios."),
          p("Si cerramos tu cuenta por incumplimiento de estas Condiciones, perderás los créditos no utilizados en la medida permitida por la ley."),
          p(`Puedes dejar de usar los Servicios en cualquier momento. Para eliminar tu cuenta, escribe a ${mailto}.`),
          p("Las disposiciones que por su naturaleza deban seguir vigentes tras la terminación seguirán en vigor, incluidas las relativas a reembolsos, Entradas y Resultados, exclusión de garantías, limitación de responsabilidad, indemnización y legislación aplicable.")
        ] },
        { h2: "15. Exclusión de garantías", id: "disclaimer", blocks: [p("<b>En la máxima medida permitida por la ley, los Servicios y todos los Resultados se ofrecen «tal cual» y «según disponibilidad», sin garantías expresas, implícitas ni legales de ningún tipo. DeTars excluye toda garantía, incluidas las de comerciabilidad, idoneidad para un fin determinado, no infracción de derechos y exactitud, y no garantiza que los Servicios funcionen sin interrupciones ni errores.</b>")] },
        { h2: "16. Limitación de responsabilidad", id: "liability", blocks: [
          p("<b>En la máxima medida permitida por la ley, DeTars no responderá en ningún caso de daños indirectos, incidentales, especiales, consecuentes o punitivos ni de pérdidas de beneficios, datos o fondo de comercio derivados de los Servicios o de estas Condiciones o relacionados con ellos, cualquiera que sea su causa o el fundamento de la responsabilidad, incluso si se ha advertido a DeTars de la posibilidad de tales daños.</b>"),
          p("<b>En la máxima medida permitida por la ley, la responsabilidad total acumulada de DeTars por todas las reclamaciones derivadas de los Servicios o de estas Condiciones o relacionadas con ellos no superará la mayor de estas cantidades: (A) lo que hayas pagado por los Servicios, incluso a través de Paddle, en los seis meses anteriores al hecho que originó la reclamación; o (B) 100 USD.</b>"),
          p("Estas Condiciones no excluyen ni limitan responsabilidades que por ley no puedan excluirse o limitarse, ni te privan de los derechos que tengas como consumidor según la ley de tu país de residencia.")
        ] },
        { h2: "17. Indemnización", blocks: [p("En la medida permitida por la ley, indemnizarás y mantendrás indemne a DeTars frente a toda reclamación, pérdida, responsabilidad, daño, coste y gasto (incluidos honorarios razonables de abogados) derivados de tu incumplimiento de estas Condiciones, el uso indebido de los Servicios, tus Entradas o la infracción por tu parte de cualquier ley o derecho de terceros, o relacionados con cualquiera de esos hechos.")] },
        { h2: "18. Legislación aplicable y controversias", id: "governing-law", blocks: [
          p("Estas Condiciones y cualquier controversia o reclamación derivada de ellas o de los Servicios o relacionada con unos u otros se rigen por la legislación de Singapur, sin aplicar sus normas de conflicto de leyes. Se resolverán mediante arbitraje en Singapur, administrado por el Centro Internacional de Arbitraje de Singapur (SIAC) conforme a su reglamento vigente al iniciarse el arbitraje. El arbitraje será en inglés y el laudo será definitivo. DeTars podrá solicitar ante cualquier tribunal competente órdenes de cesación u otras medidas cautelares para poner fin a infracciones de sus derechos de propiedad intelectual."),
          p(`Antes de presentar una reclamación, aceptas escribirnos a ${mailto} e intentar resolver la controversia de manera informal durante 30 días.`),
          p("Si eres consumidor, este apartado no te priva de la protección de las normas imperativas de tu país de residencia ni del derecho a acudir a los tribunales de ese país cuando la ley te lo reconozca.")
        ] },
        { h2: "19. Fuerza mayor", blocks: [p("No respondemos de retrasos o incumplimientos debidos a sucesos que escapen a nuestro control razonable, como desastres naturales, epidemias, guerras, terrorismo, disturbios, conflictos laborales, actos gubernamentales, ciberataques y fallos de internet, de los servicios públicos o de los proveedores de alojamiento o de modelos.")] },
        { h2: "20. Disposiciones generales", blocks: [list(
          `<b>Acuerdo íntegro.</b> Estas Condiciones, nuestra ${privacy}, nuestra ${refund}, el acuerdo de licencia incluido en la aplicación y, para las compras, las ${buyerTerms} constituyen la totalidad del acuerdo entre tú y DeTars sobre los Servicios.`,
          "<b>Divisibilidad.</b> Si alguna disposición se declara inválida o inaplicable, se aplicará en la máxima medida permitida. Las demás conservarán plena vigencia y efecto.",
          "<b>No renuncia.</b> Que no exijamos el cumplimiento de una disposición no implica renunciar a exigirlo más adelante.",
          "<b>Cesión.</b> Podemos ceder o transferir estas Condiciones, en todo o en parte, sin tu consentimiento. Tú no puedes cederlas ni transferirlas sin nuestro consentimiento previo por escrito.",
          "<b>Idioma.</b> Estas Condiciones se han redactado en inglés. Si una traducción difiere de la versión en inglés, prevalece esta última."
        )] },
        { h2: "21. Cambios en estas Condiciones", blocks: [p("Podemos revisar estas Condiciones periódicamente a nuestra discreción. Publicaremos la versión revisada en esta página y actualizaremos la fecha del encabezado. Si el cambio es sustancial, te avisaremos por medios razonables, por ejemplo, por correo electrónico o en la aplicación. Si sigues usando los Servicios tras la entrada en vigor de las Condiciones revisadas, las aceptas.")] },
        { h2: "22. Contacto", blocks: [p(`Si tienes preguntas sobre estas Condiciones, escribe a ${mailto}.`)] }
      ]
    },
    privacy: {
      title: "Política de privacidad | DeTars",
      description: "Qué datos personales trata DeTars, por qué, quién nos ayuda a tratarlos y cómo acceder a ellos o eliminarlos. Tus conversaciones se guardan en tu dispositivo. No vendemos datos personales.",
      kicker: "Información legal", h1: "Política de privacidad", doc: true, updated, notice: notice("/privacy"),
      answer: "La aplicación DeTars guarda tus conversaciones y su memoria en tu dispositivo. Para gestionar las cuentas, los créditos y los modelos oficiales tratamos un conjunto limitado de datos personales: datos de cuenta, claves de dispositivos y registros de uso y de pedidos. No guardamos el contenido de tus instrucciones ni de las respuestas en nuestras bases de datos. No vendemos datos personales.",
      sections: [
        { h2: "1. Quiénes somos", blocks: [p(`DeTars («DeTars» o «nosotros») es responsable del tratamiento de los datos personales descritos en esta Política de privacidad. Se aplica a la aplicación, las cuentas y los créditos de DeTars, al servicio de modelos oficiales y a este sitio web (en conjunto, los «Servicios»). Puedes escribirnos a ${mailto}.`)] },
        { h2: "2. Datos que se quedan en tu dispositivo", id: "local", blocks: [
          p(`DeTars se ejecuta en ${computer}. Tus conversaciones, la memoria que crea la aplicación y los archivos con los que trabaja se guardan en tu propio disco. Puedes consultarlos y eliminarlos en tu dispositivo cuando quieras.`),
          p("Para ejecutar una función que usas, el contenido necesario (instrucciones, archivos, audio o transcripciones, por ejemplo) se envía directamente o a través de nuestra pasarela a los proveedores de IA, voz u otros servicios que la ejecutan, según sus propias políticas (véase el apartado 4). Si te comunicas con DeTars mediante Telegram, Slack, Feishu, WeChat u otra aplicación de mensajería, los mensajes pasan por su servicio y se rigen por su política de privacidad.")
        ] },
        { h2: "3. Datos que tratamos en nuestros servidores", id: "data", blocks: [
          list(
            "<b>Datos de cuenta</b> obtenidos al iniciar sesión con Google: correo electrónico, nombre e identificador de cuenta.",
            "<b>Datos del dispositivo:</b> identificador y clave pública del dispositivo para verificar que firma las solicitudes, junto con datos básicos que la aplicación comunica al registrarlo, como su nombre, sistema operativo y versión y tipo de procesador.",
            "<b>Registros de uso de los modelos oficiales:</b> fecha y hora, modelo, número de tokens y créditos cobrados por solicitud.",
            "<b>Registros de pedidos y pagos:</b> identificador del pedido, paquete, importe y estado. Nunca recibimos ni guardamos el número completo de tu tarjeta. Las notificaciones de pago de Paddle que conservamos con el pedido pueden incluir datos limitados, como el tipo de tarjeta, los cuatro últimos dígitos, la fecha de vencimiento y el nombre del titular.",
            "<b>Comunicaciones de asistencia:</b> correos que nos envías y nuestras respuestas."
          ),
          p("Usamos estos datos para ofrecerte una cuenta, verificar dispositivos, gestionar y facturar el uso de los modelos oficiales, tramitar pedidos y reembolsos, prevenir fraudes y abusos y atender solicitudes de asistencia.")
        ] },
        { h2: "4. Tus instrucciones y las respuestas", id: "content", blocks: [
          p("<b>Al usar los modelos oficiales de DeTars, no guardamos el contenido de tus instrucciones ni de las respuestas en nuestras bases de datos.</b> El intercambio con OpenRouter y el proveedor del modelo se realiza a través de nuestra pasarela para generar la respuesta y se rige por sus políticas."),
          p("Como la mayoría de los servicios en línea, conservamos registros operativos y de seguridad para mantener y proteger los Servicios y resolver problemas. Pueden contener de forma incidental fragmentos limitados de solicitudes o respuestas, por ejemplo, si un proveedor devuelve un error. Solo los conservamos el tiempo necesario para estos fines."),
          p("Para ayudar a OpenRouter a prevenir abusos, le enviamos un identificador seudónimo derivado de tu cuenta, nunca tu correo electrónico ni tu nombre."),
          p("Si usas tus propias claves de API, las solicitudes se envían al proveedor que hayas configurado, conforme a tu acuerdo con él. No consumen créditos de DeTars ni pasan por nuestra pasarela de modelos oficiales.")
        ] },
        { h2: "5. Pagos", blocks: [p(`Paddle es el vendedor oficial (Merchant of Record) de los créditos de DeTars. Al pagar, recoge tus datos de pago, correo electrónico y datos de facturación y los trata según su política de privacidad. Indicamos a Paddle a qué cuenta de DeTars pertenece el pedido mediante un identificador interno. Paddle nos avisa de cada pago, reembolso o ${chargeback}.`)] },
        { h2: "6. Este sitio web", id: "website", blocks: [p("Este sitio no utiliza herramientas de análisis ni cookies de seguimiento. Se aloja en GitHub Pages, que puede registrar datos técnicos como tu dirección IP para ofrecer y proteger el sitio. Las páginas cargan fuentes de Google Fonts, por lo que tu navegador las solicita a los servidores de Google. La página <code>/pay</code> carga el sistema de pago de Paddle, que instala sus propias cookies.")] },
        { h2: "7. Proveedores de servicios y comunicación de datos", id: "processors", intro: "Para prestar los Servicios recurrimos a los siguientes proveedores. Solo compartimos los datos personales necesarios para prestar los Servicios, con arreglo a sus condiciones y compromisos de protección de datos.", blocks: [
          list(
            "<b>Cloudflare:</b> alojamiento e infraestructura de servidores, pasarela y bases de datos.",
            "<b>Auth0 (Okta):</b> inicio de sesión.",
            "<b>Google:</b> inicio de sesión.",
            "<b>Paddle:</b> pagos, como vendedor oficial.",
            "<b>OpenRouter y los proveedores de modelos a los que dirige las solicitudes:</b> generación de respuestas de los modelos oficiales.",
            "<b>Otros proveedores de IA, voz y demás servicios:</b> ejecución de las funciones que elijas usar.",
            "<b>GitHub Pages:</b> alojamiento de este sitio web."
          ),
          p("Estos proveedores pueden tratar datos personales en otros países, incluido Estados Unidos. También podemos comunicar datos personales cuando lo exija la ley o para proteger a DeTars y sus usuarios frente a fraudes o abusos.")
        ] },
        { h2: "8. Bases jurídicas", id: "legal-bases", intro: "Si se te aplica el RGPD o el RGPD del Reino Unido, tratamos tus datos personales sobre las siguientes bases jurídicas:", blocks: [list(
          "<b>Ejecución de nuestro contrato contigo:</b> proporcionarte tu cuenta, tus créditos y los modelos oficiales.",
          "<b>Intereses legítimos:</b> proteger los Servicios, prevenir fraudes y abusos y mejorar los Servicios con datos operativos, no con tus conversaciones.",
          "<b>Obligaciones legales:</b> conservar registros fiscales y contables.",
          "<b>Consentimiento:</b> cuando te lo pidamos. Puedes retirarlo en cualquier momento."
        )] },
        { h2: "9. Conservación de datos", blocks: [list(
          "Datos de cuenta y dispositivo: mientras exista tu cuenta.",
          "Registros de pedidos y pagos: durante el plazo exigido por la legislación fiscal y contable.",
          "Registros de uso: mientras los necesitemos para la facturación y la asistencia.",
          "Registros operativos y de seguridad: solo el tiempo necesario para mantener y proteger los Servicios y resolver problemas."
        )] },
        { h2: "10. Tus derechos", id: "rights", blocks: [p(`Según dónde vivas, normas como el RGPD, el RGPD del Reino Unido y la CCPA te otorgan derechos sobre tus datos personales, como acceder a ellos, rectificarlos, eliminarlos, recibir una copia, oponerte a su tratamiento o limitarlo. Para ejercerlos, escribe a ${mailto}, preferiblemente desde la dirección con la que inicias sesión. Puede que debamos verificar tu identidad. Responderemos dentro del plazo legal. Si se elimina tu cuenta, conservaremos los registros de pedidos durante el tiempo que exija la ley. También puedes presentar una reclamación ante la autoridad local de protección de datos.`)] },
        { h2: "11. No vendemos datos personales", blocks: [p("No vendemos datos personales ni los compartimos con fines publicitarios.")] },
        { h2: "12. Menores", blocks: [p(`Los Servicios están destinados a personas de 16 años en adelante y no se dirigen a niños. Si crees que un niño nos ha proporcionado datos personales, avísanos en ${mailto} y los eliminaremos.`)] },
        { h2: "13. Seguridad", blocks: [p("Aplicamos medidas técnicas y organizativas razonables para proteger los datos personales. Las conexiones a nuestros servicios están cifradas, cada dispositivo acredita su identidad con su propia clave y el acceso a nuestros sistemas está restringido. Ningún método de transmisión o almacenamiento es totalmente seguro. Cuando lo exija la ley, te notificaremos cualquier vulneración de la seguridad de los datos personales que te afecte.")] },
        { h2: "14. Cambios en esta política", blocks: [p("Podemos actualizar esta Política de privacidad periódicamente. Publicaremos la versión actualizada en esta página con la nueva fecha en el encabezado. Si el cambio es sustancial, te avisaremos por medios razonables, como el correo electrónico o la aplicación.")] },
        { h2: "15. Contacto", blocks: [p(`Si tienes preguntas sobre esta Política de privacidad o sobre cómo tratamos los datos personales, escribe a ${mailto}.`)] }
      ]
    },
    refund: {
      title: "Política de reembolsos | DeTars",
      description: "Las compras en DeTars son definitivas y no reembolsables, salvo que la ley o las Condiciones de compra de Paddle exijan lo contrario. Podemos conceder reembolsos a nuestra discreción.",
      kicker: "Información legal", h1: "Política de reembolsos", doc: true, updated, notice: notice("/refund"),
      answer: `Todas las compras son definitivas y no reembolsables, salvo que la ley o las Condiciones de compra de Paddle exijan lo contrario. Si algo salió mal, escribe a ${mailto} con el correo de tu cuenta y el identificador del pedido. Podemos conceder un reembolso a nuestra discreción.`,
      sections: [
        { h2: "1. Regla general", blocks: [p(`Todas las compras, incluidos los paquetes de créditos, las suscripciones a Packs y las compras de pago único, son definitivas y no reembolsables, salvo que la ley o las ${buyerTerms} exijan lo contrario. Cancelar una suscripción evita renovaciones futuras, pero no da lugar al reembolso del periodo de facturación en curso.`)] },
        { h2: "2. Reembolsos discrecionales", blocks: [p("En otros casos podemos conceder reembolsos o restituir créditos a nuestra discreción. Hacerlo no nos obliga a proceder igual en ningún otro caso.")] },
        { h2: "3. Cómo solicitar un reembolso", blocks: [p(`Escribe a ${mailto} e indica el correo de tu cuenta de DeTars y el identificador del pedido o adjunta el recibo de Paddle. También puedes contactar directamente con Paddle mediante el enlace del correo en el que recibiste el recibo.`)] },
        { h2: "4. Cómo se tramitan los reembolsos", blocks: [p("Los reembolsos aprobados se realizan a través de Paddle, nuestro vendedor oficial, por el método de pago original. Los créditos o la compra reembolsados se retiran de tu cuenta. El plazo para recibir el dinero depende de tu banco o del emisor de tu tarjeta.")] },
        { h2: latam ? "5. Contracargos" : "5. Devoluciones de cargos", blocks: [p(`Si tienes algún problema con una compra, escríbenos antes de impugnar el pago ante tu banco o el emisor de la tarjeta. Si se produce ${latam ? "un" : "una"} ${chargeback} o se revierte el pago de otra forma, retiraremos de tu cuenta los créditos o la compra correspondientes y podremos suspender tu cuenta e impugnar ${latam ? "el contracargo" : "la devolución"}.`)] },
        { h2: "6. Tus derechos legales", blocks: [p(`Esta política no afecta a los derechos que te reconoce como consumidor la legislación de tu país de residencia. En general, tus compras se rigen por nuestras ${terms}.`)] },
        { h2: "7. Contacto", blocks: [p(`Si tienes preguntas sobre esta política, escribe a ${mailto}. Incluye el identificador del pedido para que podamos localizar tu compra.`)] }
      ]
    }
  };
}
