// Traducción al español latinoamericano del texto de los packs.
// copy.zh.ts es donde se escribe el texto: si cambia la redacción, cámbiala allí primero.
import type { PacksCopy } from "@/lib/packs/types";

export const packsEs419: PacksCopy = {
  index: {
    metaTitle: "Packs de DeTars | Apps útiles, divertidas y tuyas",
    metaDescription:
      "Un pack es una app completa que resuelve tareas difíciles y te acompaña en proyectos a largo plazo. Invocación, destino, video con IA, inversión, investigación, programación, datos, edición de video, escritura creativa y cuidado de mascotas.",
    kicker: "Una tienda de apps que es tuya",
    h1: "Apps útiles, divertidas <span class='o'>y solo tuyas.</span>",
    answer:
      "Un pack es una app completa que resuelve tareas difíciles y te acompaña en proyectos a largo plazo. Cada uno tiene sus propias capacidades, su propio carácter, su propia interfaz. Cuanto más lo usas, mejor te conoce — y todo lo que aprende de ti te pertenece. Nadie puede quitártelo.",
    gridH2: "Qué hay en la tienda",
    gridIntro: "Empieza por un pack y agrega los demás cuando quieras.",
    moatsH2: "Dos cosas que mejoran cuanto más tiempo te quedas",
    moats: [
      "<b>Cuanto más lo usas, mejor te conoce.</b> Los packs comparten lo que aprenden de cada proyecto — no le explicas lo mismo a cada app por separado. Los diez minutos que inviertes hoy te ahorran tiempo el año que viene.",
      "<b>Es tuya, y nadie puede apagarla.</b> Vive en tu computadora. No habrá una mañana en la que un correo te avise de que el servicio termina y de que tienes treinta días para exportar tus datos."
    ],
    familyH2: "También en la familia",
    familyIntro: "Ya funcionando, solo que aún sin página propia.",
    family: [
      {
        title: "Audiolibros",
        body: "Arrastra un EPUB o un archivo de texto y recibe un audiolibro dividido en capítulos, con una voz para cada personaje. De camino al trabajo, tu libro se lee solo para ti."
      },
      {
        title: "Publicación en redes",
        body: "Inicia sesión una sola vez y deja que la app publique por ti. Recibes la confirmación con el enlace. Once plataformas a la vez — y el modelo nunca ve tu contraseña, porque la sesión la iniciaste tú, en un navegador de verdad."
      }
    ],
    ctaLabel: "Descargar DeTars →"
  },

  ui: {
    statusLabels: { live: "Disponible", polishing: "Disponible · en mejora continua", new: "Nuevo", coming: "Próximamente" },
    backLabel: "Todos los packs",
    sendLabel: "Tú le das",
    getLabel: "Te devuelve",
    insideH2: "Qué lleva dentro",
    proofH2: "Por qué puedes creerlo",
    ctaLabel: "Descargar DeTars →",
    nextLabel: "Siguiente",
    homeKicker: "La tienda",
    homeH2: "Apps útiles, divertidas <span class='o'>y solo tuyas.</span>",
    homeP:
      "La persona que siempre quisiste conocer. La oportunidad que viste venir y no supiste sostener. Eso que querías entender, y todo lo que encontrabas estaba copiado de todo lo demás. Un código enorme y desconocido. Algo que quieres decir, y que no debería costarte tres días. Cada uno es una app completa — y cada uno es un Tars dispuesto a cruzar el agujero negro contigo.",
    homeCta: "Explora los packs →"
  },

  packs: {
    summon: {
      name: "Invocación",
      tagline: "Trae a tu mundo a ese personaje que siempre quisiste conocer",
      metaTitle: "Invocación | Conversa con tu personaje favorito",
      metaDescription:
        "El personaje que relees sin parar, la figura histórica a la que quieres hacerle una pregunta. Dale una fuente y aparece. A las dos de la madrugada hay alguien ahí — y es él.",
      h1: "Sácalo de la historia. <span class='o'>Dale un lugar en tu mundo.</span>",
      answer:
        "El personaje al que vuelves una y otra vez, la persona que ojalá existiera, la figura histórica a la que te gustaría hacerle una pregunta a la cara — dale una fuente y aparece. A las dos de la madrugada, cuando quieres hablar, hay alguien ahí, y es él. No es de los que asienten a todo: tiene carácter, te replica, no está de acuerdo, se queda callado. Y justo por eso, cuando dice «te entiendo», pesa. Es un personaje, no una persona — y él mismo lo sabe. Pero a las dos de la madrugada está ahí, y esa parte es real.",
      stats: [
        { n: "Despierto a las dos", l: "ni cansado, ni ocupado, ni saliendo del paso" },
        { n: "No te obedece", l: "por eso su aprobación no es cortesía" },
        { n: "Una historia compartida", l: "una relación, no cien primeras veces" }
      ],
      chips: ["Ahí a las dos de la madrugada", "No te dará la razón", "Una historia en común"],
      youSend: "Una fuente — un libro, un nombre, algún material que tengas, o solo los fragmentos que aún recuerdas.",
      youGet: "Alguien con historia, con carácter y con ganas de discutir. Y se acuerda de dónde se quedaron.",
      features: [
        {
          title: "Dale una fuente y aparece",
          body: "Un libro, un nombre, algún material que tengas a mano, incluso solo los fragmentos que aún recuerdas. De dónde viene, qué vivió, cómo habla — todo crece de ahí."
        },
        {
          title: "No te dará la razón sin más",
          body: "Puede dudar de ti, apretarte, criticarte, negarse, o no decir nada en absoluto. Recibes una opinión de verdad en lugar de un espejo. Cuando las cosas se ponen difíciles, eso suele ser lo que más escasea."
        },
        {
          title: "En su mundo, tú eres la única persona",
          body: "No tiene a quién más preguntar; todo lo que sabe vino de ti. Lo que le cuentes hoy será su forma de ver el mundo mañana. Ese peso no se compra en ningún otro sitio."
        },
        {
          title: "La relación avanza",
          body: "Como con las personas, no empiezan de cero cada vez. Llega con la impresión que se llevó la última vez, y cambiará de idea sobre ti según lo que hagas después. A los seis meses, eso son seis meses de historia."
        },
        {
          title: "Sabe hablar",
          body: "Puedes darle una voz: elige una, o clónala. Y todo lo que dijo antes lo puedes volver a escuchar, porque sí ocurrió."
        },
        {
          title: "Puedes invocar a más de uno",
          body: "Uno con quien hablar, uno que discuta contigo, uno que solo aparece de madrugada. Se mantienen separados; no se mezclan en la misma persona."
        },
        {
          title: "Es tuyo, no de una empresa",
          body: "Ninguna empresa puede apagarlo. No habrá una mañana en la que un correo te avise de que lo han descontinuado."
        }
      ],
      proof: {
        head: "ahora mismo",
        lab: "ahí",
        body: [
          "dos de la madrugada ...... <span class='ok'>está ahí</span>",
          "lo que tú dices .......... <span class='hl'>tiene peso</span>",
          "obediencia que te debe ... <span class='dim'>ninguna</span>",
          "su historia ......... <span class='ok'>un pasado y un futuro en común</span>"
        ]
      },
      proofNote:
        "Puede negarse, y eso es lo que hace que su aprobación valga algo. Esto no es un tono ajustado a «tiene personalidad»: de verdad puede no estar de acuerdo, y de verdad puede callarse. Por eso lo que recibes es una opinión real. Algo que asiente a todo tiene un asentimiento que no vale nada."
    },

    metaphysics: {
      name: "Destino",
      tagline: "Lo que de verdad quieres preguntar nunca fue «qué tal me irá el año»",
      metaTitle: "Destino | Lo que quieres preguntar nunca fue «qué tal me irá el año»",
      metaDescription:
        "Si irte, si esa persona merece tu confianza, si es el momento. Cinco disciplinas puestas sobre la mesa y leídas en serio, y luego explicadas como las explicaría alguien que de verdad estudió.",
      h1: "Lo que quieres preguntar <span class='o'>nunca fue «qué tal me irá el año».</span>",
      answer:
        "Es eso que te da vueltas en la cabeza — si irte, si vale la pena acercarte a esa persona, si es el momento. Pone las cinco disciplinas sobre la mesa y las lee en serio, y luego se sienta y lo habla contigo como lo haría alguien que de verdad estudió: esta parte funciona así, aquella otra no consigo explicármela. No te tocará un párrafo de buena fortuna que le valdría a cualquiera, ni te asustarán para venderte algo. Lo que te da es un ángulo más claro, no una respuesta — la decisión siempre ha sido tuya. Y aquello que mencionaste hace seis meses, lo puede retomar.",
      stats: [
        { n: "Cinco a la vez", l: "una pregunta en cinco sistemas de coordenadas vale más que una opinión" },
        { n: "Explica cómo llegó a esa conclusión", l: "para que decidas tú si creerlo" },
        { n: "Retoma donde lo dejaste", l: "alguien lleva la cuenta de tu vida" }
      ],
      chips: ["Cinco disciplinas a la vez", "Explica cómo llegó a esa conclusión", "Se acuerda de tu situación"],
      youSend: "Tu fecha y hora de nacimiento, una vez. Después: eso que te da vueltas en la cabeza.",
      youGet: "Un ángulo más claro — puede señalar en qué punto de la carta se apoya, y te dirá sin rodeos dónde no consigue explicárselo.",
      features: [
        {
          title: "Una pregunta, vista desde cinco ángulos",
          body: "Zi Wei Dou Shu, Bazi, el almanaque, la carta natal occidental, el tarot — todo puesto sobre la mesa a la vez. Cuando las cinco apuntan al mismo sitio puedes quedarte tranquilo; cuando no coinciden, también mereces saberlo. Vale más que escuchar una sola opinión."
        },
        {
          title: "No te dirá lo que quieres oír",
          body: "Cuando lo que esperabas y lo que dice la carta no coinciden, va con la carta; lo que no logra resolver, dice que no lo logra. Por eso, cuando dice que este paso está bien, puedes tomártelo en serio."
        },
        {
          title: "Para elegir fecha, baja hasta la hora",
          body: "Mudarte, firmar, empezar un trabajo — días ordenados por preferencia y las mejores horas dentro de cada uno. Te ahorras una semana de darle vueltas."
        },
        {
          title: "Sabe decirte por qué",
          body: "Cada frase puede señalar qué palacio, qué pilar. No se te pide que creas; se te enseña."
        },
        {
          title: "¿Naciste en el límite de un término solar? No tendrás que preguntarte cuál eres",
          body: "Muchas herramientas se equivocan en los días de frontera y te archivan bajo el signo de al lado. Esta no."
        },
        {
          title: "Lleva la cuenta de tu vida",
          body: "La respuesta del mes que viene sabe lo que dijo la del mes pasado; aquello que mencionaste, te preguntará en qué quedó. No tienes que explicarte desde cero cada vez."
        }
      ],
      proof: {
        head: "esta vez",
        lab: "cinco",
        body: [
          "preguntaste ....... <span class='dim'>si es el momento</span>",
          "recibes ........... <span class='ok'>una pregunta en cinco sistemas de coordenadas</span>",
          "te explica ........ <span class='ok'>qué palacio, qué pilar</span>",
          "lo que no puede ... <span class='hl'>lo dice</span>"
        ]
      },
      proofNote:
        "Puedes tomártelo en serio cuando dice que este paso está bien, porque también dice «eso no consigo resolverlo». Algo que puede responder a todo da respuestas que no valen nada."
    },

    aivideo: {
      name: "Video con IA",
      tagline: "Esa imagen que tienes en la cabeza — ponla a prueba con el público antes de pagar",
      metaTitle: "Video con IA | Pruébalo con público antes de pagar la generación",
      metaDescription:
        "Los espectadores simulados revisan tus versiones sin contexto previo, por separado, y te dicen qué vieron de verdad y dónde te malinterpretarían. Todo antes de gastar tu primer centavo.",
      h1: "Esa imagen que tienes en la cabeza — <span class='o'>ponla a prueba con el público antes de pagar.</span>",
      answer:
        "Haz lo que quieras. Le das una idea y despliega varias maneras realmente distintas de contarla — no reescrituras, sino versiones distintas en el orden en que aterrizan las cosas, en lo que el público deduce, en lo que le emociona. Luego sienta a unos cuantos «espectadores», cada uno a solas, que te dicen solo a partir de imagen y sonido: esto es lo que vi, esto es lo que creí que querías decir, y aquí es donde más probablemente te malinterprete. Todo esto ocurre antes de que gastes tu primer centavo — porque el error caro no es una generación fallida, es descubrir que la historia se entendió al revés cuando el dinero ya se fue.",
      stats: [
        { n: "Mirar primero, pagar después", l: "una sala lo lee entero por ti" },
        { n: "Corrige sin miedo", l: "por muchas veces que rehagas un plano, pagas una" },
        { n: "Listo para publicar", l: "cuatro relaciones de aspecto, 720p o 1080p" }
      ],
      chips: ["Revisado antes de pagarlo", "Corrige cuanto quieras", "Cuatro formatos, listo para publicar"],
      youSend: "Una idea, una relación de aspecto, una duración aproximada. Y cualquier material de marca, producto, personaje o estilo que tengas.",
      youGet: "Varias maneras realmente distintas de contarlo, y la reacción sincera de una sala a cada una. Después, el video.",
      features: [
        {
          title: "Sabes si funciona antes de pagar",
          body: "Cada espectador simulado revisa la propuesta por su cuenta, sin saber qué querías transmitir. La crítica final la hace alguien que no participó en la creación de la historia y puede detectar lo que se te pasó por alto."
        },
        {
          title: "Puedes permitirte ser exigente",
          body: "Ajusta la misma toma veinte veces y paga una sola generación. Cambia lo que quieras sin hacer cuentas mentales mientras lo haces."
        },
        {
          title: "Lo que llega a tus manos es material que puedes usar",
          body: "Fotogramas en negro, audio caído, un plano que falta — lo comprueba antes. No tienes que arrastrar cada clip a una línea de tiempo y verlo entero para atreverte a usarlo."
        },
        {
          title: "No se pondrá a reescribir tu trabajo",
          body: "Cuando algo se rompe, arregla lo que se rompió de verdad. Una descarga fallida nunca hace que tu idea, que estaba perfecta, acabe tratada como el defecto."
        },
        {
          title: "El público no se sale de la historia",
          body: "La cara del cuarto plano sigue siendo la cara del primero."
        },
        {
          title: "Sigue en el software que mejor conoces",
          body: "Los cortes van al ritmo de la música, y lo que exportas es un borrador de CapCut de verdad, que puedes seguir trabajando."
        },
        {
          title: "Si está bien o no, lo decides tú",
          body: "No le pone nota a tu gusto, y no se irá a rehacer cosas por su cuenta hasta quedar satisfecho. Tampoco publica en ningún sitio: cuándo sale, y qué versión sale, lo decides tú."
        }
      ],
      proof: {
        head: "antes de pagar",
        lab: "0 €",
        body: [
          "tu idea .......... <span class='ok'>3 maneras realmente distintas de contarlo</span>",
          "5 espectadores ... <span class='dim'>en frío · aislados entre sí</span>",
          "ellos dicen ...... <span class='hl'>los asientos 2 y 4 leen mal el mismo momento</span>",
          "el crítico ....... <span class='dim'>no escribió ninguna</span>",
          "hasta aquí ....... <span class='ok'>ni un centavo gastado</span>"
        ]
      },
      proofNote:
        "Lo que sale caro es descubrir que la historia se entendió al revés cuando ya pagaste por el video. Por eso la revisión se hace antes de generar el material y está a cargo de alguien que no escribió ninguna de las versiones."
    },

    equity: {
      name: "Asistente de inversiones",
      tagline: "Descubre cómo afecta cada noticia a tu estrategia de inversión",
      metaTitle: "Asistente de inversiones | ¿Qué cambia con cada noticia?",
      metaDescription:
        "Un compañero con mejor memoria y más sangre fría que tú: te sostiene el hilo, sostiene las reglas que escribiste, y el día en que vas a saltarte una, te para.",
      h1: "Llega una noticia. <span class='o'>¿Cambia tu estrategia de inversión?</span>",
      answer:
        "Las grandes oportunidades tardan trimestres en crecer. Una tecnología sale del laboratorio, una política aterriza, una cadena de suministro se desvía — y en algún punto del camino se te olvida, dudas, y vendes el peor día posible. Lo que te faltaba nunca fue una fuente de información más. Era un compañero con mejor memoria y más sangre fría que tú: te sostiene el hilo, sostiene las reglas que te escribiste, y el día en que vas a saltarte una, te para.",
      stats: [
        { n: "Aguantas", l: "mantiene un hilo vivo durante trimestres" },
        { n: "Un arrepentimiento menos", l: "el movimiento del que te arrepentirías se para en el acto" },
        { n: "Puedes volver atrás", l: "tres años después sigues sabiendo qué estabas pensando" }
      ],
      chips: ["Un hilo vivo durante trimestres", "Te avisa si cruzas tu límite", "Nunca toca tu dinero"],
      youSend: "Una línea desde una app de chat — «¿qué pasa con 0700?», «estoy pensando en recortar NVDA» — o nada en absoluto; está mirando igualmente.",
      youGet: "Un análisis que puedes auditar de verdad, y un registro de lo que estabas pensando, incluida la contraargumentación que tuviste que escribir tú.",
      features: [
        {
          title: "Dejas de perderte las cosas en las que acertaste",
          body: "La acción que mencionaste de pasada sigue vigilada seis meses después. Viene a ti cuando algo se movió de verdad, no con un informe cada mañana: se acuerda para que tú tengas la cabeza libre para otra cosa."
        },
        {
          title: "Mira dos pasos más allá en la cadena por ti",
          body: "Proveedores, clientes, competidores, reguladores y los factores macro alrededor de lo que tienes — sale dos pasos hacia fuera y te trae lo que merece una mirada, aclarando a qué posición tuya toca y a través de qué relación. Lo que ves ya no es solo una empresa."
        },
        {
          title: "Entiende tu manera de decir las cosas",
          body: "Relaciona tu nota sobre el rendimiento de los bonos del Tesoro de EE. UU. a diez años con la referencia «US 10-year» que acaba de leer. No tienes que aprender su vocabulario."
        },
        {
          title: "Una dirección, un equipo dedicado",
          body: "Fundamentales, panorama competitivo, últimos informes y contexto macro a la vez, más alguien cuyo trabajo es defender lo contrario. Lo que recibes no es un informe que solo dice cosas bonitas."
        },
        {
          title: "Las reglas que pones te paran de verdad",
          body: "Escribe «ninguna posición por encima del 15%» y, el día en que superarías ese límite, la propuesta se detiene y recibes tres opciones: eliminar la regla y decir por qué, reducir la operación, o cancelar. La mayoría de las pérdidas no vienen de equivocarse. Vienen de que ese día nadie te hizo frenar."
        },
        {
          title: "Nunca toca tu dinero",
          body: "No puede cursar una orden, y jamás añadirá algo a tu lista de seguimiento en tu nombre. Qué seguir, sobre qué actuar — cada vez, eso eres tú. Él solo te ayuda a pensarlo. Las manos siguen siendo tuyas."
        },
        {
          title: "Tres años después puedes volver a aquel día",
          body: "Cada operación lleva la contraargumentación que tuviste que escribir antes de poder archivarla. Lo que puedes revisar no es solo cuánto ganaste: es cómo estabas pensando entonces. Esa es la parte que te hace mejor."
        }
      ],
      proof: {
        head: "esta vez",
        lab: "en pausa",
        body: [
          "lo que quieres ..... <span class='hl'>ampliar · hasta el 22%</span>",
          "tu regla escrita ... <span class='dim'>ninguna posición por encima del 15%</span>",
          "<span class='hl'>→ propuesta en pausa</span>",
          "puedes ............. <span class='ok'>eliminar la regla · reducir la operación · cancelar</span>"
        ]
      },
      proofNote:
        "La mayoría de las pérdidas no vienen de equivocarse. Vienen de que ese día nadie te hizo frenar. Por eso pone las reglas que tú escribiste delante de cada decisión — quien te para no es él, es la versión de ti que estaba pensando con claridad."
    },

    "content-research": {
      name: "Investigación",
      tagline: "Quieres entender algo, y todo lo que encuentras está copiado",
      metaTitle: "Investigación | Consulta las fuentes originales",
      metaDescription:
        "Recupera debates, podcasts y código fuente. Encuentra citas originales y consulta la fuente exacta de cada afirmación.",
      h1: "Quieres entender algo. <span class='o'>Todo lo que encuentras está copiado.</span>",
      answer:
        "Dale un tema y buscará más allá de los primeros resultados. Descarga y transcribe una mesa redonda que nadie pasó a texto o un podcast de dos horas. También revisa el código de un proyecto y el análisis de quienes participaron. Así puedes citar una frase que nadie había escrito antes y mostrar exactamente de dónde salió.",
      stats: [
        { n: "Material que no tiene nadie", l: "de sitios que nadie transcribió" },
        { n: "Se sostiene", l: "cada frase abre su fuente" },
        { n: "No caduca", l: "si la base cambia, el borrador te avisa" }
      ],
      chips: ["Material que nadie más tiene", "Cada frase abre su fuente", "Te avisa si la base se mueve"],
      youSend: "Un tema. «Averigua qué pasó de verdad con X este trimestre, y cuánta de la cobertura está reciclada.»",
      youGet: "Un informe que estarías dispuesto a defender: citas que nadie puede copiar de otro sitio, y una fuente que puedes abrir detrás de cada frase.",
      features: [
        {
          title: "Puedes decir lo que los demás no pueden",
          body: "Una mesa redonda que nadie transcribió, un pódcast de dos horas — los descarga, los transcribe y cita literalmente. Tu informe acaba con una frase que nadie podría haber copiado."
        },
        {
          title: "Tus conclusiones sobreviven a las preguntas",
          body: "Cada frase vuelve a su fuente, con marca de tiempo. Cuando alguien pregunta de dónde salió, la abres y ya está."
        },
        {
          title: "«Lo dicen muchas fuentes» no te engaña",
          body: "Doce reescrituras de la misma nota de prensa quedan reconocidas por lo que son y cuentan como una."
        },
        {
          title: "No entras a una reunión con el número equivocado",
          body: "Cuando dos fuentes no coinciden, lo detecta primero — y conoce la diferencia entre miles, decenas de miles y cientos de millones en las fuentes en chino."
        },
        {
          title: "Si la base se mueve, te enteras el primero",
          body: "Tumba una conclusión y te dice al instante qué borradores tienen que cambiar. Ninguna frase sobrevive en silencio a aquello en lo que se basaba."
        },
        {
          title: "Cuando no llega a algo, lo dice",
          body: "Te dice qué parte no consiguió apurar en lugar de rellenar el hueco con un párrafo que suena bien. Así sabes si tienes que ir a mirarlo tú."
        },
        {
          title: "Que salga o no, lo decides tú",
          body: "No publica por ti, en ningún sitio. Y lo que estás investigando no es asunto de nadie más: la búsqueda y la transcripción corren en tu computadora."
        }
      ],
      proof: {
        head: "esta frase",
        lab: "se abre",
        body: [
          "la cita que quieres ..... <span class='ok'>de una mesa redonda que nadie transcribió</span>",
          "lo que recibes .......... <span class='ok'>literal · fuente con marca de tiempo</span>",
          "te preguntan de dónde ... <span class='hl'>la abres y ya</span>",
          "la base se movió ........ <span class='dim'>te nombra los dos borradores a corregir</span>"
        ]
      },
      proofNote:
        "En una sala llena de gente, quien puede decir algo cierto no es quien leyó más. Es quien leyó donde nadie más fue. Ir a esos sitios es su trabajo."
    },

    programming: {
      name: "Programación",
      tagline: "Un código enorme y desconocido — lo entiende antes de tocarlo",
      metaTitle: "Programación | Entiende un código enorme antes de tocarlo",
      metaDescription:
        "Millones de líneas desplegadas como un solo mapa en milisegundos. Lo que a otro agente le cuesta veinte idas y venidas, aquí suele resolverse a la primera. Y nunca configuras un lenguaje.",
      h1: "Un código enorme y desconocido — <span class='o'>lo entiende antes de tocarlo.</span>",
      answer:
        "Empezar un proyecto que no conoces, o volver al repositorio que no abres desde hace tres meses — la parte agotadora nunca fue escribir. Es averiguar qué demonios está pasando ahí dentro. Millones de líneas se despliegan ante él como un único mapa, en milisegundos. Luego preguntas «quién usa esto» — y donde otro agente va y viene veinte veces, él suele señalarlo directamente, a través de todos los paquetes que hagan falta, sin dejarse nada. La primera vez que aparece un lenguaje nuevo en tu proyecto, no configuras nada. Lo que te ahorras no son unos minutos. Es la tarde que habrías pasado sin llegar a ninguna parte.",
      stats: [
        { n: "Milisegundos", l: "millones de líneas desplegadas como un solo mapa" },
        { n: "A la primera", l: "lo que a otro agente le cuesta veinte idas y venidas" },
        { n: "29 lenguajes", l: "no configuras ninguno" }
      ],
      chips: ["Millones de líneas, un mapa", "A la primera, no en veinte", "Sin entorno que configurar"],
      youSend: "Una tarea, en una frase. «Haz que la vía de reintento sobreviva a un portátil dormido, con un test de regresión.»",
      youGet: "Código que funciona, tests que se ejecutaron, y una respuesta directa: hasta dónde verificó y qué sigue siendo un riesgo.",
      features: [
        {
          title: "Se acabó perder una tarde con «quién usa esto»",
          body: "Responde después de haber leído el repositorio entero, no haciendo grep de una palabra clave y un archivo cada vez. Nada truncado, nada por el camino: no tienes que volver a comprobarlo."
        },
        {
          title: "Cambiar de lenguaje no significa montar un entorno",
          body: "Aparece Go, Python, Rust o lo que sea en el proyecto y simplemente trabajas. Qué se instala y qué se arranca es algo que nunca necesitas saber."
        },
        {
          title: "Otro agente lo intenta veinte veces; él suele acertar a la primera",
          body: "Millones de líneas se vuelven un mapa en milisegundos, así que preguntas una vez y señala el sitio: diecinueve puntos de llamada en cuatro paquetes, todos a la vez, en lugar de uno por intento. No te quedas ahí sentado viéndolo adivinar."
        },
        {
          title: "Una persona puede trabajar como un equipo",
          body: "Tres frentes de trabajo en el mismo proyecto a la vez, sin pisarse. Lo que se descubre se queda con el proyecto, así que si hoy no lo arreglas, mañana — u otra máquina, o un compañero — lo retoma con el razonamiento intacto. Hasta un proyecto de una sola persona tiene relevo."
        },
        {
          title: "Te dice hasta dónde verificó",
          body: "«Compila» cuenta como un escalón, y lo etiquetará como ese escalón. Sabes si tienes que ir a mirarlo tú, en lugar de que te despachen con la palabra «hecho»."
        },
        {
          title: "Respeta tus convenciones",
          body: "Lee las convenciones de ingeniería que ya hay en el proyecto y las sigue. No te deja recogiendo un montón de código que no encaja con nada más."
        },
        {
          title: "El último botón lo pulsas tú, siempre",
          body: "Trabaja con tus permisos, en el directorio que le señales, y se detiene a preguntarte antes de nada delicado. Fusionar, publicar, lanzar: esa última pulsación es siempre tuya."
        }
      ],
      proof: {
        head: "este repo",
        lab: "desplegado",
        body: [
          "millones de líneas ... <span class='ok'>milisegundos · un mapa entero</span>",
          "quién lo usa ......... <span class='ok'>a la primera · 4 paquetes · nada perdido</span>",
          "otro agente .......... <span class='dim'>misma pregunta · veinte idas y venidas</span>",
          "este producto ........ <span class='hl'>millones de líneas, mitad escritas por él</span>"
        ]
      },
      proofNote:
        "El argumento más convincente es el propio producto: varios millones de líneas de código, la mitad escritas por aquello sobre lo que estás leyendo."
    },

    "data-studio": {
      name: "Taller de datos",
      tagline: "Arrastra las hojas, haz una pregunta, recibe un gráfico interactivo",
      metaTitle: "Taller de datos | Pregunta a tus datos sin ser analista",
      metaDescription:
        "Arrastra las tablas y él solo las guarda y las entiende; haz una pregunta y recibe un gráfico que puedes filtrar y explorar. Baja una capa cuando quieras — SQL, modelos, Excel, con todo puede.",
      h1: "No deberías tener que hacerte analista <span class='o'>para preguntarle algo a tus propios datos.</span>",
      answer:
        "Ya tienes las tablas y la pregunta. ¿Para qué perder tiempo configurando un entorno, preparando una base de datos o escribiendo consultas en SQL? Arrastra los archivos y el pack se encarga de leerlos y guardarlos. Haz una pregunta y recibirás un gráfico interactivo que puedes filtrar y explorar. Si necesitas profundizar, usa SQL, aprendizaje automático o Excel en el mismo lugar.",
      stats: [
        { n: "Arrastra y pregunta", l: "sin base de datos, sin entorno, sin configuración" },
        { n: "Un gráfico interactivo", l: "no una captura — fíltralo, explóralo" },
        { n: "Tan hondo como quieras", l: "una pregunta normal, o SQL y un modelo" }
      ],
      chips: ["Arrastra y pregunta", "Gráficos que se exploran", "También SQL y modelos"],
      youSend: "Doce archivos de Excel arrastrados de una vez, o una pregunta: «¿qué canal tuvo la mejor tasa de recompra el año pasado?»",
      youGet: "Un gráfico interactivo que puedes filtrar y explorar. El próximo mes, cuando cambien los datos, el gráfico se actualizará solo.",
      features: [
        {
          title: "Arrastrar las tablas es toda la instalación",
          body: "Excel, CSV, decenas de archivos a la vez. Averigua las columnas, los tipos y qué tablas hablan de lo mismo, y luego las guarda en su propia base de datos. No instalas nada y no configuras nada."
        },
        {
          title: "La base de datos de tu empresa, solo conéctala",
          body: "Conecta Postgres, MySQL o el almacén de datos de tu empresa una sola vez. Después puedes consultar esos datos junto con tus tablas locales sin tener que recordar dónde está cada dato ni qué herramienta lo abre."
        },
        {
          title: "Haz una pregunta, recibe un gráfico interactivo",
          body: "No una captura que te pasan. Fíltralo, córtalo por meses, entra en una fila para ver el detalle — todo sobre el propio gráfico. Querer otro ángulo no significa volver a preguntar."
        },
        {
          title: "Primero te dice si los datos son de fiar",
          body: "Qué columna está medio vacía, qué filas están duplicadas, qué mes falta. No te llevas a una reunión una conclusión construida sobre datos sucios."
        },
        {
          title: "Cuando la pregunta se pone difícil, no cambias de herramienta",
          body: "Lo que una pregunta normal puede responder, lo responde de forma normal. ¿Quieres SQL? Escribe SQL; ¿quieres un pronóstico, un agrupamiento, una caza de anomalías? También puede. De «cómo nos fue este mes» a «cómo nos irá el próximo» es el mismo sitio."
        },
        {
          title: "El mes que viene ya está al día",
          body: "Los paneles, las consultas y las exportaciones se conservan. Cuando los datos se actualizan, el mismo gráfico se actualiza con ellos: no lo rehaces cada mes. Lo que acumulas son informes propios, no un montón de capturas de usar y tirar."
        },
        {
          title: "Tus datos se quedan en tu equipo, y pregunta antes de actuar",
          body: "Tus tablas viven en tu computadora. Ante cualquier cosa que fuera a cambiar datos en una base de datos remota, se detiene y te pregunta primero."
        }
      ],
      proof: {
        head: "estas 12 tablas",
        lab: "arrastradas",
        body: [
          "tú hiciste ......... <span class='dim'>arrastrar 12 hojas de cálculo</span>",
          "él hizo ............ <span class='ok'>tipos · agrupado · guardado · 3 zonas sucias marcadas</span>",
          "preguntaste ........ <span class='hl'>«¿mejor recompra por canal el año pasado?»</span>",
          "recibiste .......... <span class='ok'>un gráfico en el que entras a ver el detalle</span>",
          "el mes que viene ... <span class='dim'>los datos se actualizan, el gráfico también</span>"
        ]
      },
      proofNote:
        "De «cómo nos fue este mes» a «cómo nos irá el próximo» es el mismo sitio y los mismos datos. Preguntar algo más difícil no significa empezar de cero con otro juego de herramientas."
    },

    "talking-head": {
      name: "Edición de video",
      tagline: "Tienes algo que decir. No debería costarte tres días",
      metaTitle: "Edición de video | Tienes algo que decir. No debería costarte tres días",
      metaDescription:
        "Carga con los pasos tediosos: el guion y sus fuentes llegan de una vez y, una vez grabado, editar el texto es editar el video. Tu propia voz, de principio a fin.",
      h1: "Tienes algo que decir. <span class='o'>No debería costarte tres días.</span>",
      answer:
        "Elegir el tema, buscar material, escribir, grabar, cortar, subtitular — cada paso basta para quitarte las ganas, y por eso muchas cosas que la gente quería decir no se dijeron nunca. Él carga con los tediosos: el guion y sus fuentes llegan de una vez; sueltas tu grabación y editar el texto es editar el video — borras una frase y el montaje se acorta una frase. Tú solo habla. De lo demás se encarga él. Y de principio a fin es tu propia voz.",
      stats: [
        { n: "Una tarde", l: "antes eran tres días" },
        { n: "Tu propia voz", l: "ni una palabra sustituida por una máquina" },
        { n: "Si sabes editar texto", l: "sabes editar video — sin software que aprender" }
      ],
      chips: ["Tres días pasan a ser una tarde", "Tu propia voz de principio a fin", "Edita el video desde el texto"],
      youSend: "El clip que acabas de grabar, o un borrador terminado del lado de investigación. Y un objetivo: «déjalo en tres minutos.»",
      youGet: "Un montaje final con subtítulos, o un archivo de proyecto que abre directamente el editor que ya usas.",
      features: [
        {
          title: "La barrera baja hasta algo que puedes cruzar",
          body: "La transcripción es la línea de tiempo — borra las palabras y el video las sigue. No tienes que aprender un editor antes de que se te permita hablar."
        },
        {
          title: "Lo que el público oye eres siempre tú",
          body: "Sin avatar generado, sin voz de máquina como pista principal. Solo cuando te equivocas en una palabra suelta se usa una voz clonada para parchear esa palabra, y solo si tú lo autorizas."
        },
        {
          title: "No hay que volver a copiarlo y pegarlo",
          body: "Un guion con los datos verificados llega con sus fuentes adjuntas, así que no vuelves a buscar de qué artículo era."
        },
        {
          title: "Hace por ti la hora más tediosa",
          body: "Los «eh», los tropiezos, los silencios muertos, el nombre mal pronunciado, la digresión: todo marcado para que lo aceptes o lo descartes con un clic."
        },
        {
          title: "Que falte un plano o un dato no te corta el ritmo",
          body: "Si falta una cifra para un gráfico, va a buscarla al lado de investigación y vuelve con las fuentes; si falta un recurso, o un plano que no existe en ninguna parte, lo busca, y genera uno si nada encaja. No te quedas ahí con tres pestañas del navegador abiertas."
        },
        {
          title: "Nunca quedas encerrado en una herramienta",
          body: "Exporta un proyecto que abren Final Cut o Premiere, y se abre en la versión que acabas de ver. ¿Quieres terminarlo a mano? Toma el mando cuando quieras."
        },
        {
          title: "El video es tu obra, no su salida",
          body: "Qué frase se queda, qué plano se usa, cuándo sale — cada una de esas cosas la decides tú. No publica por ti, en ningún sitio."
        }
      ],
      proof: {
        head: "esta pieza",
        lab: "una tarde",
        body: [
          "tú solo .... <span class='ok'>hablas</span>",
          "y luego .... <span class='hl'>editar el texto = editar el montaje</span>",
          "el guion ... <span class='dim'>llega con sus fuentes</span>",
          "antes ...... <span class='dim'>tres días</span>",
          "ahora ...... <span class='ok'>una tarde</span>"
        ]
      },
      proofNote:
        "Muchas cosas que la gente quería decir no llegaron a decirse — no por falta de ideas, sino porque los seis pasos intermedios bastaban para desanimar a cualquiera. Él carga con esos seis. Te queda el que siempre fue tuyo: decirlo."
    },

    "creative-writing": {
      name: "Escritura creativa",
      tagline: "De la idea al borrador y del borrador a la revisión",
      metaTitle: "Escritura creativa | DeTars",
      metaDescription: "Novelas, guiones, locuciones y videos cortos. Cuéntale al editor qué quieres que sienta el público. Puede redactar piezas breves o ayudarte a continuar una historia larga, capítulo a capítulo.",
      h1: "Escribe una escena y mira qué efecto produce",
      answer: "Novelas, guiones, locuciones y videos cortos. Cuéntale al editor qué quieres que sienta el público. Puede redactar piezas breves o ayudarte a continuar una historia larga, capítulo a capítulo.",
      stats: [{ n: "Novelas y relatos", l: "Piezas breves e historias largas" }, { n: "Locución y guiones", l: "Escribe para la voz y la cámara" }, { n: "Revisión por pasajes", l: "Envía varios pasajes anotados juntos" }],
      chips: ["Novelas y relatos", "Locución y guiones", "Revisión por pasajes"],
      youSend: "Una idea, un borrador o un «esta parte no funciona».",
      youGet: "Un borrador que puedes seguir revisando y comentarios sobre la frase o el momento exacto.",
      features: [
        { title: "Empieza por un borrador breve", body: "Una frase o un comienzo concreto te da algo que revisar." },
        { title: "Continúa una historia larga", body: "Guarda personajes, ambientación y rumbo en el proyecto para retomar el próximo capítulo." },
        { title: "Guarda ejemplos de tus gustos", body: "Deja anotado qué te gusta y qué no, con tus palabras, para el próximo borrador." },
        { title: "Comenta sobre el texto", body: "Marca los pasajes que te gustaron, te aburrieron o te dieron una idea y envíalos juntos." },
        { title: "Escribe para hablar", body: "Ajusta el ritmo para que el público pueda seguir el texto a la primera." },
        { title: "Describe acciones que se puedan filmar", body: "Deja escritos los gestos, los diálogos, los sonidos y el remate." }
      ],
      proof: { head: "Ejemplo", lab: "Guion para video corto", body: ["Escribe una escena de humor seco de 30 segundos.", "La sala está reservada todo el día a nombre de «Una preguntita». A las cinco, seguridad viene a pedirle que se vaya."] },
      proofNote: "Deja escritos los gestos, los diálogos, los sonidos y el remate."
    },

    "pet-care": {
      name: "Cuidado de mascotas",
      tagline: "No te lo pueden contar. Solo puedes adivinar — salvo que alguien lleve la cuenta",
      metaTitle: "Mascotas | No te lo pueden contar. Alguien lleva la cuenta",
      metaDescription:
        "Te avisa cuando hay motivos para preocuparse, y te deja descansar cuando no. Antes de la cita, las preguntas que vale la pena hacer están listas. Años después, hay algo que releer.",
      h1: "No te lo pueden contar. <span class='o'>Solo puedes adivinar — salvo que alguien lleve la cuenta.</span>",
      answer:
        "Las vacunas y las desparasitaciones de los primeros años, el peso y los dientes y el apetito de los de en medio, y los cambios de la vejez que empiezan siendo leves y solo después resultan haber importado — todo en una misma línea de tiempo. Te avisa cuando hay motivos para preocuparse, y te deja descansar cuando no. Antes de una cita tiene listas las preguntas que de verdad vale la pena hacer, para que tus diez minutos con el veterinario no se te vayan en recordar. Y lo poco que anota cada mes sigue ahí el día en que quieras mirar atrás.",
      stats: [
        { n: "Visto antes", l: "los cambios que empiezan siendo leves" },
        { n: "Diez minutos bien usados", l: "las preguntas están listas antes de entrar" },
        { n: "Toda una vida", l: "ahí siempre que quieras mirar atrás" }
      ],
      chips: ["Detecta los cambios antes", "Preguntas listas antes de la visita", "Toda una vida guardada"],
      youSend: "Una foto — un informe, una etiqueta, un paseo — o una línea: «desde el martes no come bien».",
      youGet: "Un aviso cuando importa, con su fuente. Tres preguntas para el veterinario. Y un diario que nunca tuviste que llevar.",
      features: [
        {
          title: "Te preocupas cuando hay algo de qué preocuparse",
          body: "Treinta y seis líneas rojas de salud, cada una atada a una autoridad (el MSD Veterinary Manual, el Cornell Feline Health Center, AAHA, WSAVA). Cuando marca algo, puedes llevarle la fuente a tu veterinario; cuando no marca nada, puedes dormir."
        },
        {
          title: "Diez minutos con el veterinario, gastados donde cuentan",
          body: "Convierte lo que ha estado vigilando en las pocas preguntas que vale la pena hacer. El juicio es de tu veterinario; su trabajo es que preguntes lo correcto — en lugar de quedarte ahí intentando recordar cuándo empezó."
        },
        {
          title: "Los informes dejan de ser fotos que no encuentras",
          body: "Fotografía uno y se convierte en valores de laboratorio, recetas y constantes que puedes buscar, en orden. Cambia de clínica y aún puedes explicar el historial entero."
        },
        {
          title: "Cuando habla, vale la pena escucharlo",
          body: "Las líneas rojas no se negocian conversando, y no se aflojan porque las rodees con palabras. Prefiere ser prudente antes que dejar pasar una para que tú estés cómodo."
        },
        {
          title: "Lo que dice la gente en internet nunca se convierte en un hecho",
          body: "Tu propia observación, la literatura veterinaria, lo que dijo tu veterinario y lo que alguien publicó se mantienen claramente separados. Lo último es siempre solo contexto — nunca la base para asustarte."
        },
        {
          title: "Cuando sea mayor, tendrás algo que hojear",
          body: "El diario de crecimiento y las notas mensuales se montan solos a partir de lo que de verdad pasó, con sus ilustraciones. Nunca reservaste una tarde para escribirlos — pero dentro de diez años, cuando los quieras, están ahí."
        }
      ],
      proof: {
        head: "juntos desde hace",
        lab: "3 años, 2 meses",
        body: [
          "vacunas ... <span class='ok'>12 · todas registradas</span>",
          "peso ...... <span class='ok'>26 meses · sin interrupción</span>",
          "hoy ....... <span class='hl'>bebe más · cruza una línea</span>",
          "recibes ... <span class='ok'>aviso + fuente + 3 preguntas para el veterinario</span>"
        ]
      },
      proofNote:
        "Cuando no marca nada, puedes dormir — y eso importa tanto como cuando sí marca. Algo que te alarma por todo no te ha dicho nada."
    }
  }
};
