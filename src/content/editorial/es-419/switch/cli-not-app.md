---
locale: "es-419"
section: "switch"
slug: "cli-not-app"
title: "¿Quieres desinstalar Claude Desktop después del caso Umber Finch? Sigue usando Claude con la CLI y DeTars"
seoTitle: "Claude sin Claude Desktop: conecta Claude Code CLI a DeTars | DeTars"
description: "Conecta Claude Code CLI a DeTars y recupera tus conversaciones locales sin copiar y pegar. Trabaja con una interfaz gráfica y cambia de modelo sin perder el contexto."
order: 110
lane: "already"
teaser: "¿Te gusta Claude, pero ya no quieres tener su app en tu computadora? Conserva tu suscripción y usa DeTars sin tener que trabajar todo el día en la terminal."
---

¿Quién decide cuándo una app puede escanear tu computadora? Esa pregunta encendió el debate entre desarrolladores a raíz de un hallazgo en Claude Desktop.

Al examinar el instalador, `@WildVariable` encontró un módulo de WebAssembly de unos 256 KB cifrado con AES-256-GCM. Se llamaba `Umber Finch` y, según explicó en X, la clave para descifrarlo no estaba en la computadora: la enviaban los servidores de Anthropic. **La empresa podía activar o desactivar el escáner a distancia sin distribuir una nueva versión. En la aplicación, tú no tenías ningún botón para desactivarlo.**

En una prueba sin conexión, el módulo hizo 153 consultas al sistema y generó un informe con 136 campos. Incluía claves de hardware del TPM, datos de la placa base y la BIOS, puertos TCP locales en escucha, configuración del proxy, cambios en el archivo `hosts` y hasta un conteo de los eventos del teclado y del mouse dentro de la ventana durante cinco segundos.

Un miembro del equipo de Anthropic explicó que era una prueba para combatir la reventa de cuentas, que no se había leído el historial de conversaciones y que la prueba ya se había desactivado. Anthropic retiró el módulo en la versión estable `20.3155.2` para Windows y macOS.

La explicación dejó a muchos con una duda:

> **Esta vez alguien revisó el instalador y encontró el módulo. Anthropic lo quitó. ¿Qué pasa la próxima vez?**

---

## Para usar Claude, ¿de verdad necesitas la app de Anthropic?

Seguramente instalaste Claude Desktop para tener tus tareas organizadas por proyecto, ver una vista previa de los archivos y usar Cowork. Todo sin escribir comandos en la terminal a cada rato.

El problema es que, cuando quien te vende el acceso al modelo también controla una aplicación con amplios permisos en tu computadora, **la misma herramienta que utilizas para trabajar puede servirle para detectar abusos, recopilar telemetría y hacer que te cueste más cambiar de proveedor.**

Hay un dato clave en el análisis que cambia tus opciones: **encontraron `Umber Finch` en Claude Desktop, no en Claude Code CLI.**

Así que no tienes que cancelar tu suscripción por el enojo del momento:

<p class="pull"><strong>Desinstala Claude Desktop, conserva la interfaz de línea de comandos de Claude Code y usa DeTars como app de escritorio.</strong></p>

---

## Así funciona la combinación de la CLI y DeTars

### 1. Usa tu cuenta sin pagar otra mensualidad

Si ya iniciaste sesión en **Claude Code CLI** en tu computadora, puedes conectar esa sesión a DeTars. Puedes elegir a Claude como modelo principal o sumarlo al equipo como un compañero al que le delegas tareas. También puedes conectar las herramientas de línea de comandos de **Codex** y **Antigravity**.

**Con tu propia suscripción o clave de API, usar DeTars es gratis.** No tienes que pagar otra mensualidad por la interfaz de escritorio.

### 2. Importa tus conversaciones en cuatro clics antes de quitar la app

Después de semanas de trabajo, la última decisión sobre el proyecto puede estar en un chat y el archivo que necesitas, en una tarea local de la versión anterior de Cowork. No tienes que buscarlos uno por uno.

En DeTars, abre **Configuración → Importar tareas de Claude**, haz clic en **Buscar datos locales**, selecciona los proyectos que quieras importar y haz clic en **Iniciar importación**. Aquí tienes la [guía para importar el contexto de Claude Code](/es-419/switch/import-claude-code/).

La importación se hace en tu computadora: **no se sube nada ni se modifican los originales**. Los repositorios se quedan donde están. En unos segundos puedes abrir las conversaciones con sus adjuntos locales, revisar que tengas lo que necesitas y desinstalar Claude Desktop.

### 3. Pasa del chat a un equipo de IA

Además de la interfaz gráfica, tienes un equipo que se organiza para avanzar en varios proyectos a la vez:

- Cada tarea tiene un director que desglosa el trabajo, lo reparte entre compañeros para que avancen en paralelo y comprueba los resultados.
- El [**jefe de gabinete**](/es-419/ai-team/) revisa el avance de todas las tareas, detecta bloqueos y conflictos y te consulta las decisiones que requieren tu visto bueno.
- Los [**packs**](/es-419/packs/) te dan herramientas listas para cada tipo de trabajo: [**Programación**](/es-419/packs/coding/), [**Investigación**](/es-419/packs/research/), [**Video con IA**](/es-419/packs/ai-video/), [**Edición de video**](/es-419/packs/talking-head/), [**Taller de datos**](/es-419/packs/data-studio/) y [**Escritura creativa**](/es-419/packs/creative-writing/).
- Cuando no estés frente a la computadora, conecta al jefe de gabinete con **WeChat, Feishu/Lark, Telegram, Slack o Discord** para encargar trabajo y recibir los resultados en el celular.

### 4. Conserva la memoria en tu disco y cambia de modelo cuando quieras

Aclaremos algo desde el principio: **usar la CLI no te hace invisible**. Al enviar solicitudes al proveedor del modelo, la CLI sigue enviando, según el protocolo del servicio, identificadores de cuenta, información del directorio de trabajo o del contexto de Git y parte de la telemetría. Un cliente de terceros no elimina esos envíos.

Lo que sí decides al separar el escritorio del proveedor es dónde guardas el hilo de tu trabajo y con quién lo retomas:

- **La memoria se queda contigo.** Tus notas y tu memoria a largo plazo se guardan en tu disco y se comparten entre espacios de trabajo. [¿Por qué dejar tu memoria en manos de una sola empresa de IA?](/es-419/switch/whose-memory/)
- **Oculta datos sensibles antes del envío.** Si revisas contratos, listas de personal o montos confidenciales, activa [**Privacidad automática**](/es-419/auto-privacy/) junto al cuadro de texto de la tarea. DeTars sustituye los datos sensibles detectados por marcadores en tu computadora antes de enviar el texto al modelo en la nube. En tu pantalla vuelves a ver los valores reales.
- **¿Llegaste al límite de uso? Continúa en la misma tarea.** Puedes pasar de Claude Code CLI a **DeepSeek, GPT, Gemini o uno de los más de 20 proveedores disponibles por API**. Incluso con cientos de miles de tokens de contexto, no tienes que reinstalar nada ni volver a explicar el proyecto.

---

## Elige el modelo que te convenga sin tener que mudarte de escritorio

Durante los últimos dos años nos acostumbramos a instalar una app por cada modelo que usamos. El caso `Umber Finch` dejó claro por qué vale la pena separar las dos decisiones. Al proveedor le conviene recopilar más datos sobre tu entorno y mantenerte en su plataforma. A ti te conviene tener opciones.

Piensa en el modelo como un servicio más, como la luz o el agua. Hoy puedes elegir uno por el precio y mañana otro porque programa mejor. Tu historial y tus proyectos se quedan en un espacio de trabajo independiente, de tu lado.

[Descarga DeTars](/es-419/download/), conecta la CLI de tu computadora y empieza gratis con la suscripción que ya pagas.
