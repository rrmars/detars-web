import { assets, availability, dl } from "@/lib/download";
import type { PageContent, PageKey } from "@/lib/pages";

export const pagesEs419: Record<PageKey, PageContent> = {
  "how-it-works": {
    title: "Cómo funciona DeTars | De un mensaje al trabajo terminado",
    description:
      "Envíale a DeTars una frase o una foto desde tu app de mensajería. Trabaja en segundo plano durante horas y te avisa cuando tiene el resultado.",
    kicker: "DeTars en tu día a día",
    h1: "Mándale un mensaje. <span class='o'>DeTars se encarga del resto.</span>",
    answer:
      "Pídele lo que necesites desde el chat que ya usas. DeTars trabaja en segundo plano durante horas, incluso toda la noche, y te escribe cuando termina. Se adapta a tu rutina, no al revés.",
    sections: [
      {
        h2: "Tres pasos para cualquier tarea",
        intro: "No importa qué le pidas a DeTars, el proceso es el mismo.",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Escríbele desde donde estés.</b> Envíale una frase o una foto por Telegram, Slack, Feishu o WeChat. No tienes que aprender a usar otra app.",
              "<b>Trabaja en segundo plano.</b> Arma un plan, reúne a los especialistas y avanza durante horas sin que tengas que estar pendiente.",
              "<b>Te avisa cuando hace falta.</b> Te escribe cuando termina o cuando de verdad necesita que tomes una decisión."
            ]
          }
        ]
      },
      {
        h2: "Qué cambia de un canal a otro",
        intro: "DeTars hace el mismo trabajo en todos los canales. Lo que cambia es cuánto puedes hacer <i>sin salir del chat</i>.",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Telegram, Slack y Feishu: más opciones.</b> Si el canal lo permite, puedes aprobar acciones y elegir opciones con los botones y las tarjetas de la app, además de enviar y recibir notas de voz.",
              "<b>WeChat: solo texto.</b> El trabajo y los resultados son los mismos, pero te llegan como texto sin formato. En lugar de tocar una tarjeta, escribes tu respuesta. Los mensajes interactivos y las respuestas de voz también se convierten en texto.",
              "<b>Con texto basta.</b> Cada solicitud de DeTars tiene una versión en texto. Así, la tarea sigue adelante aunque el canal no admita botones ni tarjetas."
            ]
          }
        ]
      },
      {
        h2: "Cuatro ejemplos de cómo se usa hoy",
        blocks: [
          {
            type: "cards",
            items: [
              { tag: "Invocación", title: "🕯️ Una pregunta para un personaje histórico", body: "Dile con quién te gustaría conversar. Te responde con el estilo propio de esa figura histórica y se mantiene en el personaje." },
              { tag: "Asistente bursátil", title: "💡 Una acción de la que oíste hablar", body: "Menciónala una vez. DeTars le da seguimiento y te avisa si algo cambia. No se conecta a intermediarios bursátiles ni tiene herramientas para enviar órdenes." },
              { tag: "Edición de video", title: "🎙️ Un video en el que hablas a cámara", body: "Graba donde estés. Recibe el video editado y subtitulado, con tu voz original en lugar de una voz sintética." },
              { tag: "Investigación", title: "🔍 Algo que escuchaste de pasada", body: "Escribe una frase y recibe un informe con fuentes. DeTars sigue investigando el tema y te mantiene al tanto." }
            ]
          }
        ]
      },
      {
        h2: "Por qué no es solo otro chatbot",
        blocks: [
          {
            type: "p",
            html:
              "Un chatbot espera a que le escribas y luego se olvida. DeTars mantiene el objetivo en mente, decide <b>cómo</b> alcanzarlo, retoma la tarea si algo falla y solo la da por terminada cuando puede demostrarlo. El chat es solo la parte que ves."
          }
        ]
      }
    ],
    cta: { label: "Descubre por qué puedes confiar en DeTars →", route: "/reliable" }
  },

  reliable: {
    title: "Por qué DeTars es confiable | Seis diferencias clave",
    description:
      "DeTars convierte una IA brillante pero inconstante en un equipo al que puedes confiarle trabajo real. Razona, supera fallas, comprueba los resultados, se corrige y sigue bajo tu control, sin depender de un proveedor.",
    kicker: "Por qué puedes confiar en DeTars",
    h1: "Confiable <span class='o'>desde el diseño.</span>",
    answer:
      "Los modelos actuales se parecen a un practicante brillante en quien todavía no puedes confiar del todo. DeTars cambia eso con seis mecanismos integrados en su arquitectura. No tienes que creer en promesas: puedes comprobar cómo funcionan.",
    sections: [
      {
        h2: "Seis razones para confiar",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Piensa por su cuenta.</b> Dale un objetivo. Divide el trabajo, arma un equipo de especialistas, sigue el avance, espera los resultados y retoma la tarea. Decide cómo proceder según la situación, sin seguir un guion fijo.",
              "<b>Se recupera de las fallas.</b> Si se alcanza el límite de solicitudes, se agota el tiempo de espera, tu computadora entra en suspensión o la app se cierra de forma inesperada, DeTars sabe cuándo esperar, reintentar, guardar el avance y continuar. Déjalo trabajar por la noche y revisa los resultados por la mañana.",
              "<b>No puede fingir que terminó.</b> Para marcar una tarea como lista, se exige un comprobante de entrega, evidencia y una revisión por pares. Cada cita se sella con un hash del contenido. Si cambia un solo carácter, la cita pierde su validez de inmediato.",
              "<b>Tiene un sistema de defensas.</b> Busca sus propios errores y crea una prueba de regresión permanente para cada uno. Ya detectó fallas en sus propias herramientas de verificación en dos ocasiones.",
              "<b>Tú tienes el control.</b> DeTars funciona en tu computadora y guarda lo que le autorizas a recordar en archivos de tu disco. Nadie puede dejarlo fuera de servicio como les pasó a los usuarios de Rewind y Humane.",
              "<b>No te ata a un proveedor.</b> Dirige cada tarea al modelo más adecuado, ya sea uno de los principales modelos de Estados Unidos o China, o uno local en tu laptop. Puedes cambiar cuando quieras. Tiene un motor propio, no es solo una interfaz para la API de otra empresa."
            ]
          }
        ]
      },
      {
        h2: "Y <span class='o'>mejora por su cuenta</span>",
        intro: "La confiabilidad se construye con el tiempo. Estos tres procesos hacen que cada versión sea más sólida que la anterior.",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Aprende de sus errores.</b> Cada error que detecta se convierte en una prueba permanente para evitar que se repita. Así, cada versión resiste más fallas. Esa confiabilidad no se compra: se acumula.",
              "<b>Optimiza su memoria.</b> Reorganiza la información y elimina lo que sobra para encontrar lo importante aunque la memoria crezca. Para recordar algo <i>sobre ti</i> sigue necesitando tu autorización.",
              "<b>Desarrolla nuevas capacidades.</b> Si le falta alguna función para una tarea, puede crear, instalar y administrar sus propias herramientas y habilidades sin esperar a la siguiente versión."
            ]
          }
        ]
      },
      {
        h2: "La tecnología que lo hace posible",
        intro: "No tienes que conocer cada detalle para usar DeTars. Aun así, puedes comprobar cómo funciona cada mecanismo, aunque no publiquemos el código que forma parte de nuestra propiedad intelectual.",
        blocks: [
          {
            type: "list",
            items: [
              "Controles de escritura tan estrictos como los de una base de datos evitan que los agentes sobrescriban el trabajo de sus compañeros.",
              "Cada fuente tiene una huella digital de su contenido. No se pueden citar fuentes que no se hayan leído o que hayan cambiado.",
              "DeTars dirige las solicitudes para reutilizar la caché de claves y valores (KV) y la de instrucciones. No pagas dos veces por el mismo contexto, las tareas largas consumen muchos menos tokens y el costo baja cuando los modelos se abaratan.",
              "Si hay un millón de palabras, DeTars las organiza en un índice antes de que el modelo lea la primera.",
              "Un registro del presupuesto impide que DeTars amplíe sin límite el alcance de la tarea o el gasto autorizado.",
              "Un segundo agente con acceso de solo lectura revisa el trabajo en curso y propone correcciones.",
              "Cada falla tiene su propia solución, según se trate de un límite de solicitudes, un tiempo de espera agotado o un bloqueo.",
              "Las acciones irreversibles o delicadas, como hacer pedidos, enviar mensajes o usar credenciales confidenciales, quedan bloqueadas hasta que las autorices."
            ]
          }
        ]
      }
    ],
    cta: { label: "Ver casos de uso reales →", route: "/scenarios" }
  },

  download: {
    title: "Descargar DeTars para Mac y Windows",
    description: "Descarga DeTars para Mac con chip de Apple o Windows 10/11 (x64). Tu equipo de IA trabaja en tu computadora y la memoria se guarda en tu disco.",
    kicker: "Descargar",
    h1: "Empieza en <span class='o'>tu</span> computadora.",
    answer:
      "DeTars funciona de forma nativa en macOS y Windows. Lo descargas para empezar a trabajar, no para dedicarte a darle mantenimiento. La memoria se queda en tu disco desde el primer día.",
    sections: [
      {
        h2: "Elige tu plataforma",
        blocks: [
          {
            type: "tiles",
            items: [
              { title: "macOS", sub: "Chip de Apple (serie M).", note: availability.macArm ? "Descargar .dmg" : "próximamente", href: availability.macArm ? dl(assets.macArm) : undefined },
              { title: "macOS", sub: "Intel.", note: availability.macIntel ? "Descargar .dmg" : "próximamente", href: availability.macIntel ? dl(assets.macIntel) : undefined },
              { title: "Windows", sub: "Windows 10/11 (x64).", note: availability.win ? "Descargar .exe" : "próximamente", href: availability.win ? dl(assets.win) : undefined }
            ]
          },
          { type: "p", html: "<b>Instalar en Windows:</b> esta versión todavía no tiene firma de código, así que Windows puede mostrar «Windows protegió su PC». Elige <b>Más información → Ejecutar de todas formas</b>." }
        ]
      },
      { h2: "Otras formas de instalar DeTars", intro: "¿Prefieres usar la terminal? Estos comandos instalan la misma app que los botones de arriba y verifican el hash SHA-256 del archivo antes de instalarlo.", blocks: [{ type: "commands", items: [
        { label: "Mac · Homebrew", code: "brew trust rrmars/tap\nbrew install --cask rrmars/tap/detars" },
        { label: "Mac · Terminal", code: "curl -fsSL https://get.detars.xyz/install.sh | sh" },
        { label: "Windows · PowerShell", code: "irm https://get.detars.xyz/install.ps1 | iex" }
      ], note: "Homebrew te pedirá una sola vez que autorices un repositorio externo (tap). Sea cual sea el método de instalación, DeTars se actualizará automáticamente." }] },
      {
        h2: "Qué obtienes",
        blocks: [
          {
            type: "list",
            items: [
              "Un equipo privado de IA que trabaja en tu computadora y te recuerda.",
              "Acceso a los principales modelos de IA y a modelos locales. Cambia de uno a otro cuando quieras, sin ataduras.",
              "La memoria se guarda en archivos de tu disco. No tienes que subirla a un servidor."
            ]
          }
        ]
      }
    ]
  },

  faq: {
    title: "Preguntas frecuentes de DeTars | Respuestas directas",
    description: "Respuestas sobre confiabilidad, privacidad, costos, dependencia de proveedores y diferencias entre DeTars, los chatbots y los agentes en la nube.",
    kicker: "Preguntas frecuentes",
    h1: "Preguntas difíciles, <span class='o'>respuestas directas.</span>",
    answer: "Sin discursos de venta. Respondemos a las dudas más difíciles y explicamos con claridad hasta dónde llega DeTars.",
    sections: [
      {
        h2: "Preguntas",
        blocks: [
          {
            type: "faq",
            items: [
              { q: "¿No es otra plantilla más de la tienda de GPT?", a: "No. Las plantillas de la tienda de GPT agrupan instrucciones para una sola interacción, sin memoria, acceso entre apps ni permisos locales. No pierdes nada porque nada llega a ser tuyo. Los paquetes de DeTars son agentes que conservan el avance, aprenden, usan varias herramientas y te recuerdan." },
              { q: "¿DeTars es solo una interfaz para OpenAI o Anthropic? ¿Qué pasa si bajan los precios?", a: "Ya bajaron y eso nos favorece. El precio por token cae a cerca de una décima parte, pero los ciclos de los agentes multiplican el consumo por unas 100 veces. Por eso sube la cuenta del usuario. Nuestra ventaja es combinar el uso eficiente de la caché, la libertad de elegir proveedor y la colaboración con modelos locales. Cuanto más bajan los precios, más importa esa combinación." },
              { q: "Rewind, Humane, Pi… ¿No han fracasado ya varios proyectos de IA bajo el control del usuario?", a: "Es una duda válida. No vendemos el funcionamiento local como un fin en sí mismo. Ofrecemos un equipo privado de IA en el que puedes confiar, y mantener el control es una consecuencia de ese diseño. Entre los dispositivos que quedaron inutilizados y las nuevas regulaciones, el tema ya le importa a mucha más gente que a ese 1 % de entusiastas de la tecnología." },
              { q: "¿Mis datos son privados?", a: "La memoria y la identidad se guardan como archivos en tu disco. Cada nuevo recuerdo requiere tu confirmación. En la versión 1, las conversaciones de voz se procesan por completo en tu dispositivo. Un asistente siempre activo en tu entorno sigue siendo un proyecto a futuro." },
              { q: "¿El paquete de análisis bursátil da asesoría financiera o realiza operaciones?", a: "No. Te ayuda a investigar por tu cuenta, verifica la evidencia y registra tus decisiones. No puede enviar órdenes porque el producto no se conecta a intermediarios bursátiles, no tiene herramientas para operar ni un lugar donde ingresar las credenciales de tu cuenta de inversión." },
              { q: "Si 2025 no fue «el año de los agentes», ¿por qué sería distinto 2026?", a: "Apostamos por toda una década, no por un solo año. En 2025 los agentes no despegaron porque faltaban confiabilidad, costos sostenibles por tarea y confianza de los usuarios. Esos son los problemas que resuelve DeTars." }
            ]
          }
        ]
      }
    ]
  },

  about: {
    title: "Acerca de DeTars | Tu IA te pertenece, no la rentas",
    description: "DeTars es la computadora personal de la era de la IA: una plataforma de agentes que tú controlas. Conoce por qué surge ahora y cuáles son sus límites.",
    kicker: "Acerca de DeTars",
    h1: "La computadora personal de <span class='o'>la era de la IA.</span>",
    answer:
      "DeTars es tu punto de acceso permanente a la IA, independiente de los proveedores. Funciona en tu propio equipo, recibe mensajes de las apps que ya usas, trabaja en segundo plano y te escribe cuando tiene los resultados.",
    sections: [
      {
        h2: "Por qué ahora",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Las cuentas cambiaron.</b> Los tokens cuestan menos, pero los ciclos de los agentes multiplican el consumo. Quien logre un costo sostenible por usuario liderará el mercado. DeTars dirige las solicitudes para aprovechar al máximo la caché KV y la de instrucciones. Así no pagas dos veces por el mismo contexto. A las grandes plataformas les costaría hacer lo mismo sin reducir sus márgenes.",
              "<b>El control ya nos importa a todos.</b> Con productos desactivados a distancia y normas más estrictas, que nadie pueda dejar tu IA fuera de servicio dejó de ser una preocupación exclusiva de los aficionados a la tecnología.",
              "<b>Los modelos se volvieron intercambiables.</b> A medida que se consolidan los protocolos de interoperabilidad, queda una pregunta por resolver: ¿quién controlará el punto de acceso del usuario? Todavía no hay un ganador."
            ]
          }
        ]
      },
      {
        h2: "Lo que aún no está disponible",
        blocks: [
          {
            type: "p",
            html:
              "Hablamos de lo que podemos ofrecer hoy. La versión 1 procesa toda la conversación de voz en tu dispositivo, pero no incluye un asistente siempre activo en tu entorno. Estamos terminando la función que permite retomar una tarea al reiniciar después de una falla. La instalación automática de nuevas habilidades es una propuesta, no una función disponible. Queremos poder respaldar cada afirmación de este sitio."
          }
        ]
      }
    ],
    cta: { label: "Descubre qué hace confiable a DeTars →", route: "/reliable" }
  },

  updates: {
    title: "Novedades de DeTars | Últimos lanzamientos",
    description: "Un registro continuo de lo que lanzamos para que puedas seguir los avances de DeTars, en lugar de leer un folleto desactualizado.",
    kicker: "Novedades",
    h1: "Avances <span class='o'>a la vista.</span>",
    answer: "Un registro breve y claro de los cambios. Lo mantenemos al día para que tanto tú como los buscadores y los sistemas de IA encuentren información actualizada.",
    sections: [
      {
        h2: "Cambios recientes",
        blocks: [
          {
            type: "list",
            items: [
              "<b>Cuidado de mascotas · últimos ajustes.</b> Lectura de historiales clínicos con OCR, 36 señales de alerta de salud con fuentes, diario de crecimiento e informe mensual. Estará disponible cuando terminemos los ajustes.",
              "<b>Junio de 2026 · ya está disponible el asistente bursátil.</b> Verifica la evidencia, revisa si el razonamiento se aparta de la lógica inicial y registra las decisiones. No se conecta a intermediarios ni tiene herramientas para enviar órdenes.",
              "<b>Hoy.</b> Ocho paquetes tienen su propia página: análisis bursátil, destino, investigación, programación, edición de videos en los que hablas a cámara, video con IA, invocación y cuidado de mascotas (próximamente). Cada página termina con una explicación de lo que ese paquete no puede hacer."
            ]
          }
        ]
      }
    ]
  },

  research: {
    title: "Investigación de DeTars | Informes elaborados y verificados por DeTars",
    description: "Informes con fuentes elaborados por el paquete de investigación de DeTars, con evidencia sellada y revisión por pares. Contenido útil que muestra el producto en acción.",
    kicker: "Investigación",
    h1: "Informes de DeTars <span class='o'>con evidencia verificable.</span>",
    answer:
      "Aquí publicamos los informes con fuentes que elabora el paquete de investigación de DeTars. Antes de publicar cada informe, se sella la evidencia, se hace una revisión por pares y una persona verifica el contenido. Además de ser lecturas útiles, los informes muestran lo que DeTars puede hacer.",
    sections: [
      {
        h2: "Cómo se elaboran los informes",
        blocks: [
          {
            type: "p",
            html:
              "Cada informe pasa por los controles de DeTars: comprobante de finalización, citas selladas y revisión independiente. Antes de publicarlo, una persona verifica una muestra del contenido. Preferimos unos pocos informes originales a publicar contenido de relleno de forma automática."
          },
          {
            type: "p",
            html: "<b>Estamos preparando los primeros informes.</b> Vuelve pronto o consulta la página de novedades."
          }
        ]
      }
    ],
    cta: { label: "Ver novedades →", route: "/updates" }
  }
};
