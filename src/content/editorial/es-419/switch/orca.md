---
locale: "es-419"
section: "switch"
slug: "orca"
title: "Orca ya tiene 194k estrellas. Si te cansa vigilar diez terminales, prueba DeTars como alternativa"
seoTitle: "¿Alternativa a Orca? Usa tus suscripciones y deja de vigilar diez terminales | DeTars"
description: "Orca se hizo viral por dejarte usar tus propias suscripciones. DeTars también conecta tus cuentas de Claude Code, ChatGPT y Antigravity, y suma un jefe de gabinete y Packs por disciplina para convertir una consola multiagente en un equipo de IA."
order: 107
lane: "already"
teaser: "Alinear diez IA brillantes no te da un equipo: te da diez informes que tienes que juntar tú."
---

En los últimos meses, si te mueves en el mundo del desarrollo, es casi imposible no haberse topado con Orca.

194k estrellas en nueve meses, 29 grupos de chat comunitarios abiertos de golpe y X y las comunidades de desarrolladores llenos de capturas con cuatro o cinco agentes corriendo en paralelo. Y si se volvió viral así no fue solo por ser open source, sino por una frase que cualquiera reenvía sin dudarlo:

> **Usa las suscripciones que ya pagas, sin contratar nada nuevo.**

Da justo en el clavo. En tu computadora ya tienes instalado Claude Code, pagas tu cuota de ChatGPT o acumulas un puñado de claves API. Nadie quiere sumar otra suscripción cada vez que aparece una herramienta nueva.

Lo bueno es que **eso mismo también puedes hacerlo directamente en DeTars.**

Eso sí, las cosas claras desde el principio: Orca es software libre bajo licencia MIT y es gratuito. Así que cuando llamamos a DeTars una “alternativa” a Orca, **no hablamos de ahorrarte el costo del software, sino una factura mucho más cara: la atención que te dejas cada día intentando tener bajo control a todos esos agentes.**

---

## “Usa las suscripciones que ya pagas, sin contratar nada nuevo”: en esto coincidimos, y te guardamos un as en la manga

Si lo que te enganchó de Orca es no pagar otra suscripción de modelos por una herramienta más, dar el salto a DeTars te cuesta casi cero esfuerzo:

- Si ya tienes instalados e iniciados **Claude Code** o **Antigravity** en tu computadora, DeTars los conecta directamente como modelo principal usando sus propias sesiones;
- También puedes conectar tu **cuenta de ChatGPT (cuota de Codex)**;
- ¿Tienes saldo con otros proveedores? DeTars admite **claves API de más de 20 proveedores de modelos**: las pegas y listo.

**Con tus propias suscripciones o claves API, DeTars es gratis.** Y si prefieres no pelearte con cuentas ni claves, también puedes comprar créditos oficiales de DeTars y olvidarte de configuraciones.

No tienes que cancelar ninguna suscripción ni dejar de lado las herramientas de CLI a las que ya estás acostumbrado. No se desperdicia ni un céntimo de lo que ya pagas.

---

## Orca te ayuda a vigilar diez terminales a la vez; DeTars quiere que dejes de vigilar terminales

Seamos justos: Orca no ha llegado hasta aquí por casualidad.

Lanzar tres git worktrees para poner a distintos agentes a competir sobre el mismo problema, anotar diffs línea por línea y devolverlo todo en un clic, señalar elementos de una web con Design Mode para ajustar el frontend o dejar que un agente arregle un fallo de CI por su cuenta... los primeros cinco minutos de demo impresionan de verdad.

Pero casi cualquiera que haya trabajado varios días en serio con una consola multiagente acaba chocando con otro muro.

Cada nuevo worktree te obliga a configurar cómo compartir `.env` y `node_modules`; la barra lateral se llena de una docena de sesiones parpadeando entre `working`, `needs you` y `done`.

Parece que estás al mando de una flota. **En realidad, te has convertido en el recadero y el capataz de diez terminales.**

La terminal A cambia una interfaz y la terminal B ni se entera y sigue programando con la anterior; la solución que ayer cerraste tras media hora debatiendo con un agente tienes que volver a explicarla desde cero al abrir una ventana nueva; te pasas el día vigilando diez barras de progreso y acabas más agotado que cuando usabas una sola terminal.

El motivo es muy sencillo:

> **Alinear diez IA brillantes no te da un equipo: te da diez informes que tienes que juntar tú.**

Orca lleva al extremo el concepto de “consola multiagente”: parte de que tú abres ramas, vigilas estados y revisas cada entrega a mano.

DeTars toma el camino opuesto: **sacarte del puesto de controlador y devolverte el de jefe.**

---

## Los mismos Claude Code y Codex; cambias cómo se organizan y la experiencia da un vuelco

### 1. Claude Code, Codex y Antigravity no son solo modelos: son “compañeros” a los que delegar trabajo

En DeTars, el Claude Code, Codex y Antigravity que ya tienes en la computadora trabajan como compañeros de equipo: DeTars puede delegar tareas concretas a estos agentes de CLI para que cada uno haga su parte y devuelva el resultado.

Y lo más importante: no tienes que abrir ventanas a mano ni trocear el trabajo tú solo.

En DeTars, **cada tarea tiene su propio responsable (un director)**. Si es pequeña, la resuelve él solo; si crece, monta su propio equipo en paralelo —desglose, implementación y verificación avanzan a la vez— y solo acude a ti cuando de verdad hace falta decidir o dar el visto bueno.

Tú dejas claros el objetivo y el criterio de aceptación; del trabajo pesado se encarga el equipo por dentro.

### 2. Una IA más que no escribe código: tu jefe de gabinete

Aquí está la diferencia de fondo entre DeTars y cualquier consola multiterminal.

Cuando abres diez ventanas en Orca, los diez agentes bajan la cabeza y se centran en su parcela. **Nadie levanta la vista para ver el conjunto.**

En DeTars hay una IA dedicada a no enterrarse en tareas sueltas, sino a ponerse a tu lado y vigilar todo lo que está en marcha. La llamamos **[jefe de gabinete](/es-419/ai-team/) (Chief of Staff)**.

Se ocupa justo de esos casos en los que cada ventana parece ir perfecta por separado, pero juntas están a punto de liar una buena.

Imagina que vas a publicar una nueva versión:
- La IA de desarrollo te avisa: aquel fallo ya está arreglado.
- La IA de publicación te avisa: el instalador ya está empaquetado.

Las dos dicen la verdad. Solo que el arreglo no llegó a entrar en ese instalador.

Aunque vigiles veinte barras de progreso es fácil que se te pase, mientras que el jefe de gabinete te frena antes de hacer clic en el botón de publicar:

> Un momento. Lo que ayer te preocupaba tanto, desarrollo lo ha arreglado, es verdad. Pero si publicas ahora, mañana la gente abrirá la aplicación y se encontrará con el mismo problema. ¿Esperamos un poco?

Coordinar entre tareas, recordarte lo que se te olvidó y detectar la frase que falta entre dos informes: esa es la persona que de verdad te faltaba.

### 3. Tu día no es solo escribir código: con las mismas suscripciones, cambia de oficio con Packs

Orca es un ADE pensado para programar; su campo de batalla son los repositorios, las ramas y los PR.

Pero buena parte de quienes hoy prueban herramientas multiagente son desarrolladores independientes, fundadores de equipos pequeños o empresas de una sola persona. Escribir el código es solo la mitad del trabajo: ¿quién hace la investigación de competencia? ¿Quién monta el video de lanzamiento? ¿Quién limpia los datos y saca los informes de producto? Y si además quieres analizar los resultados financieros de una empresa, te toca volver a una ventana de chat y pegar materiales desde cero.

DeTars resuelve esto con los **[packs](/es-419/packs/)**: sistemas de trabajo completos, con herramientas y métodos distintos para cada disciplina.

- [**Programación**](/es-419/packs/coding/): un director técnico al mando para entender el repositorio, modificar el código y ejecutar las verificaciones;
- [**Investigación**](/es-419/packs/research/): busca fuentes de primera mano, cruza datos y entrega informes con criterio propio;
- [**Video con IA**](/es-419/packs/ai-video/): trabaja narrativa, planos, sonido y ritmo para sacar una pieza acabada, no clips generados al azar;
- [**Asistente de inversiones**](/es-419/packs/equity/): sigue las empresas que te interesan, recuerda tu tesis de inversión y comprueba si sus premisas siguen en pie;
- [**Taller de datos**](/es-419/packs/data-studio/): limpia, analiza y extrae conclusiones directamente de tus datos.

**Por debajo siguen corriendo las mismas suscripciones de modelos que ya pagas.** Pero un mismo cerebro brillante, equipado con herramientas y manuales distintos, se convierte en profesionales completamente distintos.

Además, **tu memoria a largo plazo se queda en tu propio disco duro y no se pierde al cambiar de modelo.** (Cuando usas modelos en la nube, los datos necesarios para la tarea actual se envían con normalidad a ese proveedor, pero la memoria acumulada y el contexto de tu trabajo permanecen en tu disco local.) Si hoy Claude llega al límite, mañana pasas a Codex o conectas una API y sigues justo donde lo dejaste, sin volver a copiar y pegar todo el contexto.

### 4. ¿Lejos de la computadora? Háblale desde el chat que ya usas cada día

A mucha gente le gusta Orca porque, incluso lejos de la computadora, puede aprobar algo desde el celular y dejar que la IA siga trabajando.

En DeTars también puedes darle instrucciones desde el celular, pero de una forma aún más cómoda: **sin instalar una app adicional en tu celular.**

Conecta a tu jefe de gabinete directamente a **Telegram, Feishu, Slack o Discord**, las apps que ya llevas abiertas todo el día.

Bajas por un café o te acuerdas de algo en el metro y le mandas una frase por Telegram o Feishu para encargarle una tarea; si se topa con una decisión que requiere tu visto bueno, te escribe, le respondes en dos palabras, sigue adelante y te devuelve el resultado. Igual que mencionar a un compañero fiable en el chat del equipo.

---

## Y un diseño raro que no vas a encontrar en Orca: el modo Crazy

Llegados a este punto, toca hablar de la función que menos parece de una herramienta seria de productividad y que, sin embargo, más gente acaba compartiendo con captura de pantalla en redes.

Todas las herramientas multiagente compiten por hacer que la IA corra más rápido. Pero, siendo sinceros, muchas cosas llevan una semana sin salir **no porque la IA programe lento, sino porque te entró la procrastinación.**

El jefe de gabinete de DeTars puede activarse en **[modo Crazy](/es-419/switch/ten-seconds/)**. Entre los miembros del equipo de los que se ocupa, además de tus agentes de IA, está el más difícil de gestionar de todos: **tú**.

Recuerda lo que prometiste hacer con tus propias palabras y te persigue de verdad hasta que lo sacas adelante:

> ¡¡Jefe, el guion ya va por la séptima versión!! Dijiste que grabábamos el miércoles y hoy es viernes. Deja de mirar micrófonos y graba la primera frase. Diez segundos. No hace falta publicarla: ¡si la grabas, ya has ganado!

Una consola fría se queda esperando a que escribas el siguiente comando; un buen jefe de gabinete te saca del pozo de la procrastinación justo cuando estabas a punto de dejarlo a medias.

---

## Hablando claro: quién debería quedarse en Orca y quién debería probar DeTars

Ya que hablamos de alternativas, pongamos las cuentas sobre la mesa sin rodeos.

**Si encajas en alguno de estos casos, quédate en Orca sin pensarlo:**
- Valoras ante todo que sea **software libre bajo licencia MIT** y quieres modificar el código a tu gusto: DeTars no es open source.
- Dependes a diario de **git worktrees automáticos por agente para ponerlos a competir en paralelo, anotaciones línea por línea sobre diffs, integración con PR, Design Mode para señalar elementos web o Bots disparados por eventos de Slack, Linear o GitHub**: ese es el terreno fuerte de Orca; DeTars no tiene esas funciones ni pretende reinventar un IDE de código.

**Si encajas en alguno de estos casos, hoy mismo vale la pena instalar DeTars y probarlo:**
- Ya tienes **Claude Code, Antigravity, ChatGPT (cuota de Codex) o claves API de otros proveedores** y quieres exprimir lo que ya pagas sin añadir otra suscripción (o prefieres pasar de gestionar claves y usar créditos oficiales sin complicarte);
- Has comprobado que abrir diez terminales acelera la ejecución, pero te ha convertido en el recadero y capataz más ocupado de la sala;
- Tu día a día **no es solo programar**: también haces investigación, video, datos o análisis de inversión, y quieres un equipo de IA con directores por tarea y un jefe de gabinete mirando el conjunto;
- Quieres poder delegar y recibir resultados desde **Telegram o Feishu** cuando estás fuera, y no te vendría mal una IA sin miedo a llevarte la contraria cuando te cuesta arrancar.

---

Las suscripciones siguen siendo las tuyas. Claude Code y Codex siguen siendo tus herramientas de siempre.

La diferencia es simple: frente a la consola eres el controlador vigilando diez pantallas a la vez; en DeTars delegas el trabajo y, por fin, vuelves a ser el jefe que solo se ocupa de decidir.

[Descarga DeTars](/es-419/download/), trae tus suscripciones y empieza gratis.
