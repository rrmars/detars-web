---
locale: "es-419"
section: "switch"
slug: "built-with-detars"
title: "¿Cómo usamos DeTars para desarrollar DeTars?"
seoTitle: "¿Cómo usamos DeTars para desarrollar DeTars? Si ya tienes Claude Code y Codex, ¿para qué DeTars?"
description: "Inspección 387: el archivo de sesión baja de 39.6 MB a 2.8 MB y, tras actualizar, 0 escrituras lentas en cuatro horas y media. Aun así, el informe dice: no lo tachen."
order: 106
lane: "already"
teaser: "¿Qué hay que cambiar exactamente? ¿Quién lo cambia? Y una vez cambiado, ¿cómo sabes que de verdad está bien?"
---

A las diez y veinticuatro de la noche nos llega un informe.

Dice que hay un problema que no ha aparecido ni una sola vez en las últimas cuatro horas y media.

La IA que lo escribe ya lleva 387 inspecciones.

Tiene su gracia. Instalamos en la computadora un montón de IA para que nos echen una mano, y ahora necesitamos otra IA que se dedique a vigilar que esas IA no nos ralenticen la computadora.

## Si ya tienes Claude Code y Codex, ¿para qué usar DeTars?

Mientras desarrollamos DeTars, usamos a menudo Claude Code, Codex y otros agentes de IA a la vez.

Nos dimos cuenta de algo curioso.

A medida que las IA programan mejor, lo que más tiempo se lleva ya no es escribir código.

Es decidir:

<p class="pull"><strong>¿Qué hay que cambiar exactamente? ¿Quién lo cambia? Y una vez cambiado, ¿cómo sabes que de verdad está bien?</strong></p>

### Un problema real: la gente dice que “la aplicación va lenta”

Imagina que estás desarrollando una aplicación de escritorio.

Los usuarios te dicen que a veces va muy lenta.

Puedes abrir Claude Code directamente y pedirle que optimice el rendimiento.

Pero el problema puede estar en sitios muy distintos: el renderizado de la interfaz, la lectura y escritura en disco, las tareas en segundo plano, la base de datos o incluso una operación que solo se dispara la primera vez que se usa la aplicación.

Si abres cinco terminales a la vez y pones a cinco IA a investigar cada una por su lado, claro que puedes encontrar la respuesta antes.

El problema es que también tendrás cinco informes de investigación que no dejan de actualizarse.

Puede que dos de esas IA estén modificando el mismo trozo de código.

Puede que lo que ha encontrado otra explique justo lo que han observado las otras tres.

¿Quién lo relaciona todo?

### Que cada IA haga lo que mejor se le da

En DeTars, nosotros trabajamos a menudo así:

- Claude Code con Opus hace de [director técnico](/es-419/packs/coding/): entiende el problema, identifica la causa de fondo y decide la dirección técnica.
- Los modelos GPT se encargan de la implementación concreta, las pruebas y la recogida de evidencias.
- Otra IA independiente comprueba que los cambios no hayan pasado por alto el problema real.
- El [jefe de gabinete](/es-419/ai-team/) vigila las dependencias y los conflictos entre tareas, y la entrega final.

Esto no es una clasificación fija de modelos ni un reparto obligatorio.

Puedes decidir quién se encarga de qué según tu experiencia, tus cuotas de suscripción y lo que necesite cada tarea.

Lo importante es que **pueden colaborar dentro del mismo sistema de trabajo, y tú no tienes que ser quien se pasa el día copiando y pegando de una terminal a otra.**

### Con el código escrito, ¿cuánto falta para resolver el problema?

Volvamos a aquel informe.

DeTars tiene que recordar mucho trabajo en curso. Por ejemplo, hasta dónde ha leído un compañero de IA un documento muy largo y por dónde tiene que seguir la próxima vez.

Antes, algunos de esos registros para retomar la lectura se amontonaban en el mismo archivo de sesión. El archivo crecía y crecía, y a veces actualizar una cosa pequeña obligaba a esperar un buen rato.

Sacamos la parte que más ocupaba a un sitio aparte y limpiamos las asociaciones de sesión que ya no se usaban. Las pruebas en el entorno de desarrollo se aceleraron bastante.

Pero la computadora que más nos importaba era este Mac que usamos cada día para desarrollar DeTars. Lleva encima meses de proyectos reales, decenas de cosas a medio hacer y unos hábitos de uso que de estándar tienen poco. No va a tener la cortesía de atascarse dos veces menos solo porque las pruebas hayan pasado.

A las cinco y cincuenta y dos de la tarde, este Mac se actualizó a DeTars 1.3.0.

Cuatro horas y media después, la IA encargada de las inspecciones comprobó la versión que corría de verdad en la computadora y confirmó que esos cambios estaban instalados. Luego dio estas cifras:

- El archivo de sesión pasó de 39.6 MB a 2.8 MB.
- En los tres periodos de observación de seis horas anteriores a la actualización se registraron 68, 18 y 9 escrituras lentas, respectivamente.
- En las primeras cuatro horas y media después de actualizar: 0.

Lo que más nos gustó, en realidad, fue lo que venía a decir el final del informe: **todavía no lo tachen de la lista.**

Esta noche no ha habido mucho trabajo. Y aún no se ha dado otra situación que en su día dejó parado 15 segundos el servicio en segundo plano. Cuando la computadora esté realmente sobrecargada, habrá que volver a mirarlo.

### Puedes cerrar la terminal; el problema sigue en la lista de pendientes de alguien

Si solo se trata de cambiar un trozo de código, trabajar en la terminal con Claude Code o Codex también nos resulta de lo más cómodo.

Pero entre detectar la lentitud, entender la causa, cambiar el código, esperar a que se instale una versión nueva y luego esperar a una noche con suficiente carga, pueden pasar varios días. Para entonces, tú hace tiempo que estás con otras diez cosas.

En DeTars, esa observación continua se la encargamos a una tarea a largo plazo. Se despierta según lo acordado y sigue investigando desde donde lo dejó la última vez. El jefe de gabinete puede relacionar lo que encuentra con el desarrollo y la distribución en curso, y cuando aparece algo que merece nuestra atención, viene a buscarnos.

No fue que a las diez y veintitrés de la noche nos acordáramos de repente de que tocaba revisar aquel archivo.

<p class="pull"><strong>Alguien se acordaba.</strong></p>
