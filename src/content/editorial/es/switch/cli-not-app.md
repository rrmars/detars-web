---
locale: "es"
section: "switch"
slug: "cli-not-app"
title: "Tras la polémica del escáner de Claude Desktop, puedes quitar la aplicación y seguir usando Claude con la CLI y DeTars"
seoTitle: "Cómo usar Claude Code CLI con DeTars sin instalar Claude Desktop | DeTars"
description: "¿Te planteas desinstalar Claude Desktop tras el caso Umber Finch? Importa tus tareas, conserva Claude Code CLI y usa DeTars para trabajar con una interfaz gráfica, guardar la memoria en tu ordenador y cambiar de modelo."
order: 110
lane: "already"
teaser: "Puedes prescindir de Claude Desktop sin renunciar a tu suscripción ni pasarte el día en el terminal. Quédate con la CLI y llévate el trabajo a DeTars."
---

Lo que más revuelo ha causado entre los desarrolladores no es cuánto ocupaba el escáner de Claude Desktop, sino quién podía activarlo.

Al examinar el instalador, `@WildVariable` encontró un módulo de WebAssembly de unos 256 KB cifrado con AES-256-GCM. Se llamaba `Umber Finch` y, según explicó en X, la clave para descifrarlo no estaba en el ordenador: la enviaban los servidores de Anthropic. **La empresa podía activar o desactivar el escáner a distancia sin distribuir una nueva versión. En la aplicación, tú no tenías ningún botón para desactivarlo.**

En una prueba sin conexión, el módulo hizo 153 consultas al sistema y generó un informe con 136 campos. Incluía claves de hardware del TPM, datos de la placa base y la BIOS, puertos TCP locales en escucha, ajustes del proxy, cambios en el archivo `hosts` y hasta un recuento de las pulsaciones de teclado y acciones del ratón dentro de la ventana durante cinco segundos.

Un miembro del equipo de Anthropic explicó que era una prueba para combatir la reventa de cuentas, que no se había leído el historial de conversaciones y que la prueba ya se había desactivado. Anthropic retiró el módulo en la versión estable `20.3155.2` para Windows y macOS.

Aun así, queda una pregunta en el aire:

> **Esta vez alguien abrió el instalador, lo encontró y lo retiraron. ¿Y la próxima?**

---

## Querías usar el modelo. ¿Te hace falta también la aplicación del proveedor?

Si instalaste Claude Desktop, probablemente fue para organizar las tareas por proyectos, previsualizar archivos y trabajar en Cowork sin tener que teclear cada orden en el terminal.

El problema es que, cuando quien te vende el acceso al modelo también controla una aplicación con amplios permisos en tu ordenador, **la misma herramienta que utilizas para trabajar puede servirle para detectar abusos, recopilar telemetría y ponerte más difícil cambiar de proveedor.**

Por eso merece la pena fijarse en un detalle del análisis: **encontraron `Umber Finch` en Claude Desktop, no en Claude Code CLI.**

Antes de darte de baja en caliente, tienes otra opción:

<p class="pull"><strong>Desinstala Claude Desktop, quédate con la interfaz de línea de comandos de Claude Code y utiliza DeTars como aplicación de escritorio.</strong></p>

---

## Cómo trabajar con la CLI y DeTars

### 1. Aprovecha la suscripción que ya pagas

Si ya has iniciado sesión en **Claude Code CLI** en tu ordenador, puedes conectar esa sesión a DeTars. Utiliza Claude como modelo principal o como compañero al que encargar parte del trabajo. También puedes conectar las herramientas de línea de comandos de **Codex** y **Antigravity**.

**Con tu propia suscripción o clave de API, usar DeTars es gratis.** No tienes que pagar otra mensualidad por la interfaz de escritorio.

### 2. Antes de desinstalar la aplicación, llévate las conversaciones en cuatro clics

Puede que lo que te frene sean las semanas que llevas tomando decisiones en los hilos del proyecto o las tareas locales que dejaste a medias en la versión anterior de Cowork.

En DeTars, abre **Ajustes → Importar tareas de Claude**, pulsa **Buscar datos locales**, marca los proyectos que te interesen y pulsa **Iniciar importación**. Aquí tienes la [guía para importar el contexto de Claude Code](/es/switch/import-claude-code/).

La importación se hace en tu ordenador: **no se sube nada ni se modifican los originales**. Los repositorios se quedan donde están. En unos segundos puedes abrir las conversaciones con sus adjuntos locales, comprobar que tienes lo que necesitas y desinstalar Claude Desktop.

### 3. De una ventana de chat a un equipo de IA

Vuelves a tener una interfaz gráfica. La diferencia se nota en cuanto llevas varios proyectos a la vez:

- Cada tarea tiene un director que desglosa el trabajo, lo reparte entre compañeros para que avancen en paralelo y comprueba los resultados.
- El [**jefe de gabinete**](/es/ai-team/) sigue la marcha de todas las tareas, detecta bloqueos y conflictos y te consulta las decisiones que requieren tu visto bueno.
- Los [**packs**](/es/packs/) te dan un espacio específico para cada oficio: [**Programación**](/es/packs/coding/), [**Investigación**](/es/packs/research/), [**Vídeo con IA**](/es/packs/ai-video/), [**Edición de vídeo**](/es/packs/talking-head/), [**Taller de datos**](/es/packs/data-studio/) y [**Escritura creativa**](/es/packs/creative-writing/).
- Si estás fuera, conecta al jefe de gabinete con **WeChat, Feishu/Lark, Telegram, Slack o Discord** para encargar trabajo y recibir los resultados en el móvil.

### 4. Conserva la memoria en tu disco y cambia de modelo cuando quieras

Conviene dejar claro un límite: **usar la CLI no te hace invisible**. Al hacer peticiones al proveedor del modelo, la CLI sigue enviando, según el protocolo del servicio, identificadores de cuenta, información del directorio de trabajo o del contexto de Git y parte de la telemetría. Un cliente de terceros no elimina esos envíos.

Lo que sí decides al separar el escritorio del proveedor es dónde guardas el hilo de tu trabajo y con quién lo retomas:

- **La memoria se queda contigo.** Tus notas y tu memoria a largo plazo se guardan en tu disco y se comparten entre espacios de trabajo. [¿Por qué dejar tu memoria en manos de una sola empresa de IA?](/es/switch/whose-memory/)
- **Oculta datos sensibles antes del envío.** Si revisas contratos, listados de personal o importes confidenciales, activa [**Privacidad automática**](/es/auto-privacy/) junto al cuadro de texto de la tarea. DeTars sustituye los datos sensibles detectados por marcadores en tu ordenador antes de enviar el texto al modelo en la nube. En tu pantalla vuelves a ver los valores reales.
- **Si agotas la cuota, sigues en la misma tarea.** Puedes pasar de Claude Code CLI a **DeepSeek, GPT, Gemini o uno de los más de 20 proveedores disponibles por API**. Incluso con cientos de miles de tokens de contexto, no tienes que reinstalar nada ni volver a explicar el proyecto.

---

## Cambiar de modelo debería ser como cambiar de compañía eléctrica

Nos hemos acostumbrado a instalar la aplicación de cada proveedor para usar su modelo. El caso `Umber Finch` invita a cuestionar esa costumbre. Al proveedor le interesa conocer mejor tu entorno y que te quedes en su plataforma. A ti te interesa poder marcharte sin perder el trabajo.

Si cambias de compañía eléctrica, no cambias toda la instalación de casa. Con la IA debería pasar lo mismo: elige el modelo que mejor te salga de precio o mejor resuelva la tarea y conserva un escritorio independiente que esté de tu parte.

[Descarga DeTars](/es/download/), conecta la CLI de tu ordenador y empieza gratis con la suscripción que ya pagas.
