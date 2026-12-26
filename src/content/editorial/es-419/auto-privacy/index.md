---
locale: "es-419"
section: "auto-privacy"
slug: "index"
title: "Privacidad automática en DeTars"
seoTitle: "Privacidad automática en DeTars: revisa contratos con IA sin exponer nombres reales"
description: "La Privacidad automática de DeTars sustituye los nombres y otros textos sensibles por alias en tu computadora antes de que lleguen al modelo y los restaura en tu propia vista. En qué se diferencia de la ocultación, cinco casos de uso y una comparación de modelos de privacidad."
order: 0
---

**Oculta los nombres. Mantén clara la historia.**

Antes de pedirle a la IA que compare dos contratos, guardas una copia de trabajo. Cambias las empresas por letras y las personas por números. Al llegar a la novena cláusula, recibes la respuesta: «La responsabilidad del pago ha pasado de la empresa B a la empresa A».

Pasas los siguientes diez minutos consultando tu clave, con una sola pregunta entre dientes:

**¿Quién demonios es la empresa A?**

## La Privacidad automática y la ocultación de datos hacen dos trabajos distintos

Ocultas datos en un documento para entregárselo a otra persona. La Privacidad automática de DeTars existe para que la IA te ayude a trabajar y te devuelva algo que puedas leer de verdad.

Activa la Privacidad automática antes de enviar el primer mensaje en una tarea de Cowork compatible. En tu computadora, DeTars sustituye el texto sensible detectado por alias coherentes antes de que nada llegue al modelo. Cambia a la **Vista del modelo** para inspeccionar los alias exactos que se enviaron. Vuelve a **Mi vista** y los nombres reales reaparecen en tu dispositivo, sin consultar una clave ni hacer una segunda sustitución manual.

**Un acuerdo, dos vistas · Ejemplo ficticio, alias simplificados**

> Vista del modelo: En el borrador antiguo, la empresa A da el visto bueno y la empresa B paga. En el nuevo, la empresa A hace ambas cosas.

> Mi vista: En el borrador antiguo, Brookside Books da el visto bueno y Valley Press paga. En el nuevo, Brookside Books hace ambas cosas.

Con los nombres reales de vuelta, la pregunta importante salta a la vista: **«Brookside Books solo aceptaba la entrega. ¿Quién aceptó endosarle la factura a la librería?»**

## Cinco trabajos en los que ahorrarse la doble sustitución manual compensa de inmediato

**Abogados y asesoría jurídica interna · Dos acuerdos, tres nombres de empresa casi idénticos.** Compara el contrato principal, el anexo y la cadena de correos para ver quién entrega, firma y paga. Comprueba que los nombres de empresas y contactos estén ocultos para el modelo, mientras los números de cláusula y los plazos sigan siendo legibles; recibes una tabla interna con los nombres reales y las citas exactas.

**Compras y colaboraciones · A veces una palabra corriente es el secreto.** *Paper Plane* es un proyecto aún no anunciado y tu proveedor utiliza dos abreviaturas en sus correos. Añade el nombre en clave, el nombre completo y ambas abreviaturas a **Ocultar siempre** antes de comparar tres presupuestos de entrega; para pasajes enteros sensibles, como precios objetivo, fórmulas o estrategia, incluye solo las secciones que la comparación necesita.

**Servicios públicos · Oculta la fecha de nacimiento, conserva el plazo.** Para correspondencia autorizada para recibir ayuda de IA, verifica nombres, teléfonos, direcciones y fechas de nacimiento; después pide una cronología que deje muy claras la recepción el 12 de junio y la fecha límite de respuesta del 19 de junio. De vuelta en Mi vista, el personal hace el seguimiento con los nombres reales.

**Investigadores y equipos de casos · Tres testigos, una tarde.** Al trabajar con registros de texto autorizados, asigna a cada testigo un alias estable y ordena quién vio qué de primera mano, quién lo oyó de terceros y dónde chocan dos versiones. Comprueba en la Vista del modelo que no se haya escapado ningún nombre, fecha de nacimiento o teléfono; después contrasta la cronología con los originales en Mi vista.

**En casa · Ordenar la correspondencia del seguro de uno de tus padres.** Solo necesitas saber qué recibo falta y a quién llamar mañana. Deja que la detección oculte nombres y datos de contacto, añade cualquier número de póliza sensible a **Ocultar siempre** y lee la lista final de llamadas con los nombres reales restaurados.

## ¿Ya usas un modelo de privacidad o una herramienta de ocultación? ¿Deberías cambiar?

- **Quédate como estás** si ya has integrado un detector en tus sistemas con un vocabulario ajustado y un proceso de revisión. Si te interesa comparar solo la detección, puedes evaluar por separado el modelo abierto DeTars-PII.
- **Quédate como estás** con herramientas especializadas de ocultación y revisión cuando prepares una copia con datos eliminados de forma irreversible para su publicación externa. La Privacidad automática conserva los originales intactos y los borradores locales de trabajo contienen nombres reales.
- **Cámbiate** si cada semana sustituyes nombres reales antes de preguntar a la IA y vuelves a colocarlos después de cada revisión. DeTars reúne detección, asignación de alias, inspección y restauración local en una sola tarea.

## ¿Eliges un detector de privacidad? Haz dos preguntas opuestas.

**¿Qué se escapó? ¿Y cuántas palabras útiles quedaron ocultas?**

No elijas solo por los promedios. Prueba un fragmento ficticio con la forma de los archivos que manejas: un nombre repetido, dos empresas de nombre parecido, una fecha de nacimiento, una fecha de entrega y un código de proyecto que solo tu equipo reconocería:

> «Contacto: Maya Brook. Fecha de nacimiento: 3 de febrero de 1990. Brookside Books entregará a Brookside Print antes del 19 de junio. Proyecto: Paper Plane. Avisar a Maya Brook tras la aceptación».

**Publicado por el equipo de DeTars · DeTars-PII 3.1**

Evaluamos modelos con 600 documentos sintéticos de nueva creación en diez idiomas. Debajo aparecen tres modelos, con resultados promediados entre idiomas: **Sin ocultar** mide la proporción de caracteres sensibles que quedaron visibles; **Ocultados de más por cada 1,000** cuenta los caracteres ordinarios ocultados por cada mil caracteres de entrada.

| Detector | Sin ocultar | Ocultados de más por cada 1,000 |
|:--|--:|--:|
| DeTars-PII | **4.0%** | 12.2 |
| Urchade GLiNER multi-PII | 7.2% | 31.0 |
| OpenAI Privacy Filter | 21.3% | **7.1** |

Los resultados muestran qué se gana y qué se pierde. En estas pruebas, DeTars-PII dejó expuesta la menor proporción de texto sensible, mientras que OpenAI Privacy Filter conservó más texto ordinario. Por idioma, Urchade dejó escapar menos caracteres sensibles que DeTars-PII en coreano y portugués, a costa de ocultar más del doble de texto ordinario.

Si trabajas con acuerdos comerciales, importa un detalle del alcance: esta prueba puntúa los nombres de empresas, que OpenAI Privacy Filter no trata como categoría independiente. Antes de decidir, prueba una muestra ficticia en tu propio idioma y formato de documento y júzgala con tus propios ojos.

[Resultados y diseño de la prueba](https://huggingface.co/DeTars/DeTars-PII) · [Compara con texto ficticio](https://huggingface.co/spaces/DeTars/DeTars-PII-Compare)

## Tres comprobaciones rápidas en tu primera tarea

1. **Protege los secretos conocidos antes de enviar.** Añade de antemano nombres de clientes, abreviaturas y códigos de proyecto a **Ocultar siempre**: la vista previa muestra lo detectado hasta ese momento, no una auditoría exhaustiva de todos los adjuntos. Revisa también la configuración de **búsqueda con nombres reales**: por defecto, los nombres de empresas y las direcciones pueden buscarse en texto claro, así que desactiva esas opciones en tareas sensibles o simplemente indica al equipo que no busque en la web al comparar dos documentos.
2. **Proporciónale texto extraíble.** La Privacidad automática funciona con Word, PDF, Excel y correos de texto; no difumina los píxeles de fotografías ni páginas escaneadas. Mantén el material restringido al uso exclusivamente local o en redes aisladas dentro de su entorno autorizado.
3. **Mira el panel mientras trabajas y revisa el archivo final antes de enviarlo.** En el panel de privacidad de la tarea, repasa los términos reales, los alias y los recuentos; cualquier omisión que corrijas se aplicará a las solicitudes posteriores. **Antes de compartirlo fuera, revisa el propio entregable final**: un borrador de trabajo local contiene los nombres reales restaurados y no es una copia con datos ocultos.

[Volver a la guía](/es-419/switch/#office-work) · [Descargar DeTars](/es-419/download/)
