---
title: "Por qué enrutar según la caché determina la rentabilidad por tarea de los agentes para particulares"
description: "Baja el precio de los tokens, pero sube la factura de los agentes: cada ciclo multiplica las llamadas. En la IA de consumo ganan los equipos que mantienen activa la caché del modelo."
locale: es-419
publishedAt: 2026-06-20
author: DeTars Research
generatedBy: editorial
tldr: "Aunque baje el precio por token, las múltiples llamadas al modelo por tarea encarecen el total. Reutilizar las instrucciones en caché cuesta en torno al 10 % del precio base de entrada, siempre que la caché siga activa. Enrutar las solicitudes en función de ella permite ofrecer agentes accesibles."
sources:
  - title: "DigitalOcean — Caché de instrucciones para modelos de Anthropic y OpenAI"
    url: "https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean"
  - title: "AI Cost Check — Ahorro con la caché de instrucciones (OpenAI frente a Anthropic)"
    url: "https://aicostcheck.com/blog/ai-prompt-caching-cost-savings"
faq:
  - q: "Si los tokens son cada vez más baratos, ¿por qué sube la factura?"
    a: "Un agente planifica, usa herramientas, revisa y reintenta. Suele hacer decenas o cientos de llamadas al modelo por tarea, no una sola. El uso crece más rápido de lo que baja el precio por token, así que el total aumenta."
  - q: "¿Cuánto se ahorra con la caché de instrucciones?"
    a: "Se paga alrededor del 10 % del precio base de entrada, un descuento del 90 % en la parte repetida. En la práctica, el costo total de tokens suele caer entre un 70 y un 90 %, pero solo se descuenta el contexto que se recupera de la caché."
draft: false
---

Hay una idea tranquilizadora en el mundo de la IA: como bajan los precios de los modelos, usar agentes costará cada vez menos. Es engañosa. El precio por token sí baja, pero una tarea no equivale a una llamada. El agente planifica, pone en marcha agentes especializados, usa herramientas, revisa su trabajo y reintenta si algo falla. Son decenas o cientos de llamadas por tarea. **El consumo crece más rápido de lo que baja el precio y la factura del usuario sube en lugar de bajar.**

El verdadero límite de la IA de consumo no es su capacidad, sino la rentabilidad por tarea. Si dejas trabajar a un asistente durante horas, cada tarea tiene que costar tan poco que una suscripción normal pueda cubrirla.

## Dónde está el ahorro

La clave está en la caché de instrucciones. En cada llamada del ciclo se reenvía un contexto extenso que apenas cambia: instrucciones del sistema, definiciones de herramientas y documentos en uso. Los proveedores permiten almacenar ese prefijo en caché y cobran por releerlo cerca del **10 % del precio base de entrada**, un descuento del 90 % sobre lo repetido ([DigitalOcean](https://www.digitalocean.com/blog/prompt-caching-with-digital-ocean)). En la práctica, los sistemas que lo aprovechan ahorran **entre un 70 y un 90 %** del costo total de tokens ([AI Cost Check](https://aicostcheck.com/blog/ai-prompt-caching-cost-savings)).

Hay una condición: solo se descuenta el contexto que **se encuentra en la caché**. Las entradas vencen pronto y cualquier cambio de contenido u orden antes del bloque almacenado lo invalida. Un ciclo mal diseñado pierde esa ventaja una y otra vez y paga la tarifa completa.

## Por qué el enrutamiento da una ventaja difícil de imitar

No basta con activar una opción: hace falta una arquitectura que **dirija el trabajo para mantener activa la caché**. Hay que estabilizar el contexto entre llamadas, programar las lecturas antes de que venza y elegir el proveedor y el modelo que aún conservan el prefijo. Es un trabajo de ingeniería poco vistoso que no se factura por separado, pero decide si el agente es rentable.

También explica por qué les cuesta imitarlo a las grandes plataformas: resulta incómodo reducir al máximo los ingresos por tokens cuando de ellos sale tu margen.

## La estrategia de DeTars

DeTars tiene en cuenta la caché al dirigir las llamadas. Mantiene activa la caché de claves y valores (KV) o de instrucciones del modelo para no pagar dos veces por el mismo contexto. A medida que baja el precio por token, el mismo sistema abarata aún más cada tarea. Así, un particular puede permitirse dejar un agente siempre activo, incluso toda la noche.
