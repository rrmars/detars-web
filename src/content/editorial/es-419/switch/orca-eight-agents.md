---
locale: "es-419"
section: "switch"
slug: "orca-eight-agents"
title: "Por qué una guía viral de 46k vistas sobre Orca es el mejor argumento para pasarte a DeTars"
seoTitle: "¿Apagando fuegos con 8 IA en Orca? Lo que revela una guía viral sobre Orca frente a DeTars | DeTars"
description: "Un usuario avanzado de Orca compartió su guía en 6 pasos para dirigir 8 IA y admitió que la segunda semana fue un incendio constante. Ver las reglas, limpiezas manuales de memoria y el plugin propio que tuvo que montar explica al instante por qué DeTars va mucho más fluido de serie."
order: 108
lane: "already"
teaser: "Todo lo que un experto en Orca tuvo que improvisar a base de ocho reglas, limpiezas manuales de memoria y un plugin propio de seguimiento ya viene de serie en DeTars."
---

Hace unos días se hizo viral en X una guía práctica bastante extensa sobre Orca.

El creador 数字生命king (`@shjinjn14110`) explicó cómo dirige a ocho IA dentro de Orca para sacar adelante su trabajo diario. La publicación superó enseguida las 46,000 vistas ([publicación original](https://x.com/shjinjn14110/status/2133866896998994408)), y en el video tutorial de 15 minutos que la acompaña cuenta que incluso el fundador de Orca le dio “me gusta” a su montaje.

Conviene ser justos desde el principio: no es una reseña teórica ni la queja de un principiante atascado en la instalación. Este creador usa Orca en serio para gestionar una fábrica de videos cortos, artículos largos, fichas de clientes y scripts propios; tanto, que llegó a programar y publicar su propio plugin en [el directorio comunitario de plugins de Orca](https://orca.dev/plugins/kingkk469/orca-cloud-progress) para que el flujo no se desarmara.

Precisamente porque domina Orca a fondo, la confesión con la que abre su publicación golpea tan fuerte:

> **“La primera semana te mueve la novedad. La segunda te la pasas casi todos los días apagando fuegos: todo va cada vez más lento, los tokens se queman sin saber por qué, cambias una regla y los bots se pelean entre sí, y en cuanto se acumulan las tareas no tienes ni idea de cuál se ha quedado bloqueada.”**

Si recorres su ruta en seis pasos y ves el video completo, salta a la vista una ironía difícil de ignorar:

**Una guía viral pensada para demostrar lo potente que es Orca acaba siendo la prueba más clara de por qué con DeTars se trabaja mucho más a gusto.**

---

## Cinco capas de “estructura de equipo” que tuvo que construirle a Orca a mano

Cuando pones una al lado de la otra todas las soluciones de su “lista de emergencias”, te das cuenta de que más de la mitad de su esfuerzo se fue en parchear, a base de **disciplina en los prompts, aislamiento manual y plugins propios**, una estructura organizativa que Orca no trae de fábrica.

### 1. “Todo va cada vez más lento y los tokens se queman” → Imponer la regla de “sala de juntas vs. taller” y hacer relevos manuales con fichas de progreso

Al instalar Orca, lo más natural es ponerte a trabajar directamente dentro del Bot que ya te conoce mejor. Pero el creador lanza una advertencia tajante desde el minuto uno: ni se te ocurra. Si haces trabajo pesado dentro de un Bot, en dos días el contexto se dispara, las respuestas se arrastran y cada mensaje vuelve a leer todo el historial hasta reventar tu consumo de tokens.

Su solución consiste en crear primero un “Control Central” vacío y pegarle un prompt largo para obligarlo a limitarse a marcar el rumbo, delegar y responder con una sola línea (“enviado”), mientras cada trabajo real se abre en una ventana de proyecto limpia. Si la tarea se alarga, tienes que exigirle que redacte una ficha de progreso de 25 líneas como máximo y **abrir a mano una ventana nueva para pasar el testigo**.

**En DeTars:**  
El **[jefe de gabinete](/es-419/ai-team/)** que vigila el conjunto y las tareas individuales de Cowork —cada una con su propio director ejecutando el trabajo— vienen separados por arquitectura, no porque cruces los dedos esperando que la IA recuerde tus instrucciones.  
Y lo más importante en tareas largas: DeTars gestiona de forma nativa la compresión de contexto y la continuidad entre modelos. Aunque un proyecto dure varios días y supere los 900,000 tokens de contexto, puedes cambiar a mitad de camino a un modelo con una ventana mucho más pequeña y seguir justo donde estabas, sin fichas de 25 líneas ni relevos manuales entre ventanas.

### 2. “Cambias una regla y los bots se pelean entre sí” → Apagar la memoria integrada y podarla a mano cada semana

Tras probarlo a fondo, el creador da un consejo directo y sin rodeos: **desactiva la limpieza automática nocturna de memoria que trae Orca**, porque arrastra demasiado ruido del día a día y acaba convirtiéndolo todo en un caos.

Su alternativa es levantar aparte una wiki en tres niveles para el LLM, limpiarla a mano cada semana y concentrar todas las líneas rojas, el tono editorial y las normas de nomenclatura en un único *Reglamento general del equipo* para no actualizar un Bot y dejar a otros cinco contradiciéndolo.

**En DeTars:**  
Tus notas y tu memoria a largo plazo viven en tu propio disco duro (las notas son archivos Markdown corrientes), no se pierden cuando cambias de modelo y se comparten entre distintos espacios de trabajo: no hace falta copiar el mismo contexto ni las mismas reglas en ocho ventanas distintas. Cuando usas un modelo en la nube, solo se envían al proveedor los datos necesarios para la tarea en curso; todo el hilo acumulado de tu trabajo sigue quedándose contigo.  
Además, el jefe de gabinete revisa periódicamente lo que el sistema ha recordado: si algo se desvió o cambiaste de criterio, se lo dices una vez y lo actualiza, sin tener que apagar la memoria nativa para inventarte otra desde cero.

### 3. “En cuanto hay varias tareas, no sabes cuál se ha bloqueado” → Relevos a ciegas que lo obligaron a programar su propio plugin

Este es el momento más revelador de todo el tutorial.

En el video, el autor señala sin rodeos un punto ciego de Orca: cuando pones a colaborar a dos agentes —por ejemplo, Antigravity cierra un plan y se lo pasa a Codex para ejecutarlo—, **desde la conversación original no tienes ni idea de en qué punto va Codex, si se ha atascado o si ya terminó.** En cuanto te descuidas se te escapa algo y aquella automatización que tanto costó montar te devuelve al papel de coordinador humano saltando de ventana en ventana para buscar estados.

¿Cómo lo resolvió? Programó y publicó como código abierto su propio plugin de seguimiento ([Cloud Task Progress / `orca-cloud-progress`](https://orca.dev/plugins/kingkk469/orca-cloud-progress)) para juntar en un panel lateral el estado de cada tarea, el tiempo transcurrido, los bloqueos y la vista previa de las entregas.

Y si echas un vistazo justo al lado en el directorio comunitario de plugins de Orca, te encuentras con `Ensemble` (que envuelve a varios agentes en un equipo con responsable y tablero compartido) o `Review Board` (que separa las conversaciones pendientes de aprobación). **Una oleada tras otra de usuarios avanzados está soldándole a Orca por su cuenta un director, un tablero de progreso y un flujo de aprobaciones.**

**En DeTars:**  
Los Claude Code, Codex y Antigravity que ya tienes en tu computadora se conectan igual de directo a DeTars, tanto como modelo principal como en el papel de “compañeros” a los que delegar tareas.  
La diferencia es que los relevos no se quedan a oscuras: cada tarea tiene su propio director, que desglosa el trabajo, lo reparte en paralelo, recoge los resultados y los verifica. Y entre tareas distintas, tu jefe de gabinete agrupa bloqueos, conflictos y decisiones para acudir a ti solo cuando de verdad hace falta tu visto bueno.  
**No deberías tener que convertirte en desarrollador de plugins solo para saber dónde se atascó tu IA.**

### 4. “Bucles de madrugada que queman la cuota en una noche” → Un muro de reglas en prompts como freno blando

Para evitar que la factura de tokens se disparara sin aviso, el creador tuvo que convertir todos los golpes recibidos en un manual completo pegado en los prompts:

- Nunca dejar que una IA haga lo que puede resolver un script;
- Dividir las tareas en cuatro niveles, de L0 a L3;
- Prohibir la coordinación de varios modelos dentro de un Bot para no quemar 100,000 tokens en fallos de caché;
- Guardar en disco cualquier log de comandos de más de 40 líneas y pasar solo un resumen de 15;
- Detenerse de inmediato tras 3 fallos seguidos para evitar bucles infinitos que vacíen la cuota mientras duermes.

Cada una de esas lecciones es real. El problema es que **las reglas escritas en prompts son siempre límites blandos**: en cuanto una conversación larga se desvía, el modelo vuelve a tropezar. Y cada usuario nuevo tiene que memorizar, copiar y ajustar esas ocho reglas antes siquiera de empezar a producir.

**En DeTars:**  
La compresión de contexto, el reparto de herramientas, los flujos especializados y el control de errores viven en la propia arquitectura del software, en lugar de dejar en tus manos la tarea interminable de mantener un prompt maestro cada vez más largo para que la IA no descarrile.

### 5. Sacar videos, artículos y datos de clientes desde una cabina de programación → Reproductor local casero y malabares con cuatro paneles

Si miras con calma qué hacen esas ocho IA durante el día, verás que casi nada es programación pura: lotes de videos cortos, maquetación de artículos largos, revisión de datos de clientes, guiones y planificación de temas.

Hacer todo eso dentro de un IDE pensado para programar significa levantar un reproductor web local en `127.0.0.1` solo para revisar un video vertical y arrastrar pestañas en tres o cuatro paneles divididos para comparar textos con tomas.

**En DeTars:**  
Cada tipo de trabajo tiene su propia aplicación dedicada (**[packs](/es-419/packs/)**) lista para usar:

- Para buscar fuentes de primera mano y redactar informes verificables, [**Investigación**](/es-419/packs/research/);
- Para videos cortos y piezas a cámara, [**Video con IA**](/es-419/packs/ai-video/) y [**Edición de video**](/es-419/packs/talking-head/), pensados para trabajar por plano, texto y ritmo sin montarte un reproductor local;
- Para borradores largos y guiones, [**Escritura creativa**](/es-419/packs/creative-writing/), revisando y puliendo párrafo a párrafo;
- Para tablas de clientes y datos de negocio, [**Taller de datos**](/es-419/packs/data-studio/), que genera gráficos interactivos y filtrables al momento;
- Para programar y tocar proyectos reales, [**Programación**](/es-419/packs/coding/), que entiende primero el repositorio, aplica los cambios y ejecuta sus propias verificaciones.

Por debajo siguen corriendo las mismas suscripciones de modelos que ya pagas. Solo cambias de pack y ese mismo motor entra en juego con las herramientas, el método y el lienzo de entrega adecuados, sin tener que reconvertir un banco de programación en un estudio de contenido.

---

## Y lo que más valora todo el mundo —no pagar otra suscripción— aquí funciona igual

Mucha gente está dispuesta a pelearse una o dos semanas con Orca por una razón muy sencilla: no te obliga a pagar otra mensualidad de IA, sino que aprovecha las suscripciones que ya tienes.

En DeTars funciona exactamente igual:

- **Claude Code** y **Antigravity**, si ya los tienes instalados e iniciados en tu computadora, se conectan directamente a DeTars como modelos principales;
- Tu **cuenta de ChatGPT (cuota de Codex)** también se integra de forma directa;
- ¿Tienes saldo con otros proveedores? Admite **claves API de más de 20 proveedores**;
- **Con tus propias suscripciones o claves API, DeTars es gratis**; y si prefieres no lidiar con claves, puedes comprar créditos oficiales de DeTars y olvidarte.

Y si estás lejos de la computadora, sigues pudiendo delegar y recibir entregas: conecta a tu jefe de gabinete a **WeChat, Feishu/Lark, Telegram, Slack o Discord**, lánzale una idea desde el celular sobre la marcha, responde una duda rápida y recibe el resultado terminado en el mismo chat que ya llevas abierto.

---

## Hablando claro: quién debería seguir con Orca y quién va a respirar aliviado en DeTars

Cuando pones esa guía viral de 46,000 vistas al lado de esta comparativa, la frontera entre ambas herramientas queda clarísima.

**Sigue con Orca si:**
- Te gusta de verdad cacharrear: valoras que sea **open source bajo licencia MIT**, disfrutas programando tus propios plugins, ajustando tableros y arrastrando cuatro paneles para construir tu cabina a medida;
- Necesitas trabajar en **Linux** (DeTars es compatible con macOS y Windows; por ahora no con Linux);
- Dependes a diario de las carreras en paralelo con varios git worktrees, las anotaciones línea a línea sobre diffs o la integración con PR de Orca.

**Pero si al leer “la segunda semana me la pasé casi todos los días apagando fuegos” pensaste *“yo solo quiero sacar el trabajo adelante, no sacarme primero un máster en diseño organizativo de IA y desarrollo de plugins”*, prueba DeTars:**
- No quieres vigilar la frontera entre “sala de juntas y taller” ni redactar fichas de 25 líneas para relevar tareas en ventanas nuevas;
- No quieres apagar la memoria integrada para limpiarla a mano cada semana ni mantener ocho reglas en prompts rezando para que los bots no se contradigan ni quemen tu cuota de madrugada;
- No quieres perder la pista cada vez que un agente le pasa trabajo a otro, ni programar un plugin de progreso solo para ver cómo van las cosas;
- Tu semana real mezcla investigación, video, escritura, datos y código, y quieres un equipo de IA que **al abrirse ya traiga jefe de gabinete, puestos especializados, memoria compartida e informes claros**.

---

Orca te entrega un local en bruto y una caja con los mejores taladros del mercado: en buenas manos puedes montarte algo espectacular, siempre que estés dispuesto a invertir antes dos semanas apagando fuegos, redactando normas internas y soldando plugins.

Esas dos semanas son exactamente las que DeTars te ahorra.

[Descarga DeTars](/es-419/download/), conecta las suscripciones que ya pagas y ponte a trabajar desde el primer minuto.
