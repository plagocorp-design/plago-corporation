import type { Course } from '../../types/academy';

export const emprendedoresCourse: Course = {
  "id": "emprendedores-ia-redes",
  "title": "IA para Emprendedores: Contenido Viral en Redes",
  "subtitle": "Genera imágenes, videos y copy profesional con IA. Domina Grok Imagine y crea contenido que vende.",
  "description": "Curso completo de 18 horas para emprendedores que quieren dominar la creación de contenido con IA: imágenes con Grok Imagine, videos, copywriting y estrategia por red social. Incluye quiz por lección y examen final.",
  "instructor": "David Jaimes",
  "durationHours": 18,
  "level": "Principiante",
  "format": "Autogestionado",
  "image": "🚀",
  "coverImage": "/images/curso-emprendedores-ia.svg",
  "tags": [
    "Emprendedores",
    "Redes Sociales",
    "Grok Imagine",
    "18 Horas"
  ],
  "color": "border-neon-red/50 hover:border-neon-red",
  "audience": "Emprendedores, dueños de negocio, freelancers y creadores de contenido",
  "outcomes": [
    "Crear imágenes profesionales con Grok Imagine y otras herramientas",
    "Producir videos cortos para Reels, TikTok y Shorts con IA",
    "Escribir copy y captions que convierten usando prompts RCTF",
    "Tener un calendario editorial de un mes listo para ejecutar",
    "Publicar contenido consistente sin equipo de diseño"
  ],
  "modules": [
    {
      "number": 1,
      "title": "Fundamentos IA y Marketing",
      "description": "Estrategia, mentalidad y prompts",
      "lessonIds": [
        "emp-l01",
        "emp-l02",
        "emp-l03"
      ]
    },
    {
      "number": 2,
      "title": "Imágenes con IA",
      "description": "Grok Imagine y herramientas visuales",
      "lessonIds": [
        "emp-l04",
        "emp-l05",
        "emp-l06",
        "emp-l07"
      ]
    },
    {
      "number": 3,
      "title": "Video con IA",
      "description": "Reels, edición y audio",
      "lessonIds": [
        "emp-l08",
        "emp-l09",
        "emp-l10",
        "emp-l11"
      ]
    },
    {
      "number": 4,
      "title": "Contenido por red social",
      "description": "Instagram, TikTok, LinkedIn, WhatsApp",
      "lessonIds": [
        "emp-l12",
        "emp-l13",
        "emp-l14",
        "emp-l15"
      ]
    },
    {
      "number": 5,
      "title": "Producción y escalado",
      "description": "Calendario, copy y flujo completo",
      "lessonIds": [
        "emp-l16",
        "emp-l17",
        "emp-l18"
      ]
    }
  ],
  "lessons": [
    {
      "id": "emp-l01",
      "lessonNumber": 1,
      "moduleNumber": 1,
      "moduleTitle": "Fundamentos IA y Marketing",
      "title": "Por qué la IA cambió el marketing para emprendedores",
      "durationMinutes": 60,
      "objectives": [
        "Entender el panorama actual de IA generativa en marketing",
        "Identificar oportunidades para tu negocio",
        "Definir tu ventaja competitiva con IA"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "ai-brain"
        },
        {
          "type": "heading",
          "text": "La revolución silenciosa del emprendedor"
        },
        {
          "type": "paragraph",
          "text": "Hace cinco años, crear contenido profesional para redes requería diseñador, copywriter y editor de video. Hoy, un emprendedor con las herramientas correctas puede producir en una tarde lo que antes tomaba una semana. La IA no reemplaza tu creatividad: la amplifica."
        },
        {
          "type": "paragraph",
          "text": "El error más común es pensar que la IA hace el trabajo por ti. La realidad es que tú sigues siendo el director: defines la estrategia, la voz de marca y el mensaje. La IA ejecuta la producción."
        },
        {
          "type": "list",
          "items": [
            "Reducir costos de producción hasta un 80%",
            "Publicar diariamente sin equipo grande",
            "Probar múltiples creatividades en horas",
            "Personalizar mensajes por audiencia",
            "Escalar sin perder calidad visual"
          ],
          "title": "Lo que la IA habilita hoy"
        },
        {
          "type": "tip",
          "text": "No compites con quien no usa IA. Compites con quien la domina mejor que tú."
        },
        {
          "type": "heading",
          "text": "El embudo de contenido con IA"
        },
        {
          "type": "paragraph",
          "text": "Todo negocio necesita tres tipos de contenido: atracción (que te descubran), consideración (que confíen) y conversión (que compren). La IA acelera cada etapa si sabes qué pedirle en cada una."
        },
        {
          "type": "prompt",
          "title": "Diagnóstico de tu negocio",
          "text": "Actúa como consultor de marketing digital. Mi negocio es [describe tu negocio en 2 líneas]. Mi audiencia es [describe tu cliente ideal]. Analiza qué tipo de contenido en redes me conviene más (educativo, entretenimiento, testimonios, behind-the-scenes) y dame 3 ideas de posts para esta semana con el formato recomendado (imagen, carrusel o video)."
        },
        {
          "type": "heading",
          "text": "Herramientas que debes conocer"
        },
        {
          "type": "list",
          "items": [
            "ChatGPT / Grok / Claude — texto, estrategia, guiones",
            "Grok Imagine — imágenes de alta calidad (nuestra recomendación #1)",
            "CapCut / Runway — edición y video con IA",
            "Canva AI — diseños rápidos con plantillas",
            "Notion AI — calendario editorial y organización"
          ],
          "title": "Stack básico del emprendedor 2026"
        }
      ],
      "quiz": [
        {
          "id": "emp-l01-q1",
          "question": "¿Cuál es el rol correcto del emprendedor frente a la IA?",
          "options": [
            "Dejar que la IA decida todo",
            "Ser director: estrategia y mensaje; la IA ejecuta producción",
            "Solo usar IA para textos",
            "Evitar IA y hacer todo manual"
          ],
          "correctIndex": 1,
          "explanation": "Tú defines estrategia y voz; la IA acelera la producción."
        },
        {
          "id": "emp-l01-q2",
          "question": "¿Qué tipo de contenido corresponde a la etapa de \"consideración\"?",
          "options": [
            "Memes virales sin relación al producto",
            "Contenido que genera confianza: testimonios, casos, educación",
            "Solo promociones con descuento",
            "Contenido sin CTA"
          ],
          "correctIndex": 1,
          "explanation": "En consideración el usuario evalúa si confiar en tu marca."
        },
        {
          "id": "emp-l01-q3",
          "question": "¿Cuál herramienta recomendamos como #1 para imágenes?",
          "options": [
            "Microsoft Paint",
            "Grok Imagine",
            "Word",
            "Excel"
          ],
          "correctIndex": 1,
          "explanation": "Grok Imagine destaca por calidad, velocidad y comprensión de prompts complejos."
        },
        {
          "id": "emp-l01-q4",
          "question": "¿Qué error evitar al empezar con IA?",
          "options": [
            "Aprender prompts básicos",
            "Pensar que la IA reemplaza tu estrategia",
            "Probar varias herramientas",
            "Definir tu audiencia primero"
          ],
          "correctIndex": 1,
          "explanation": "Sin estrategia, la IA produce contenido genérico sin impacto."
        },
        {
          "id": "emp-l01-q5",
          "question": "¿Qué beneficio NO es típico de usar IA en marketing?",
          "options": [
            "Reducir costos de producción",
            "Publicar con más frecuencia",
            "Eliminar la necesidad de conocer a tu cliente",
            "Probar más creatividades"
          ],
          "correctIndex": 2,
          "explanation": "Conocer a tu cliente sigue siendo fundamental; la IA no lo reemplaza."
        }
      ]
    },
    {
      "id": "emp-l02",
      "lessonNumber": 2,
      "moduleNumber": 1,
      "moduleTitle": "Fundamentos IA y Marketing",
      "title": "Mentalidad de creador: estrategia antes que herramientas",
      "durationMinutes": 60,
      "objectives": [
        "Construir una estrategia de contenido sólida",
        "Definir pilares de contenido para tu marca",
        "Crear un brief creativo reutilizable"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "social-media"
        },
        {
          "type": "heading",
          "text": "Estrategia primero, herramientas después"
        },
        {
          "type": "paragraph",
          "text": "La herramienta más poderosa del mundo produce basura si no tienes claridad sobre QUÉ comunicar, A QUIÉN y PARA QUÉ. Antes de abrir Grok Imagine o cualquier app, necesitas tu estrategia de contenido en una página."
        },
        {
          "type": "heading",
          "text": "Los 4 pilares de contenido"
        },
        {
          "type": "list",
          "items": [
            "Educativo — enseña algo útil relacionado con tu industria",
            "Entretenimiento — humaniza tu marca, humor, behind-the-scenes",
            "Inspiracional — historias de transformación, valores",
            "Promocional — ofertas, lanzamientos, CTAs directos"
          ],
          "title": "Distribución recomendada: 40% educativo, 30% entretenimiento, 20% inspiracional, 10% promocional"
        },
        {
          "type": "tip",
          "text": "Regla 4-3-2-1: si publicas 10 posts al mes, 4 educativos, 3 entretenimiento, 2 inspiracionales, 1 promocional."
        },
        {
          "type": "heading",
          "text": "Tu brief creativo"
        },
        {
          "type": "paragraph",
          "text": "Un brief es el documento que le das a la IA (o a un diseñador) con todo el contexto. Sin brief, cada prompt es empezar de cero. Con brief, cada generación es consistente."
        },
        {
          "type": "prompt",
          "title": "Crear tu brief de marca",
          "text": "Ayúdame a crear un brief creativo para mi marca. Negocio: [nombre y descripción]. Tono de voz: [formal/casual/divertido/profesional]. Colores de marca: [colores]. Audiencia: [edad, intereses, dolor principal]. Pilares de contenido: [lista 3 temas]. Genera: 1) 5 frases que definen mi tono, 2) palabras que SÍ uso, 3) palabras que NO uso, 4) 3 ejemplos de hooks para mi audiencia."
        },
        {
          "type": "heading",
          "text": "Calendario mínimo viable"
        },
        {
          "type": "paragraph",
          "text": "No necesitas planificar 3 meses. Empieza con 2 semanas: 6 posts educativos, 4 de entretenimiento, 2 inspiracionales, 2 promocionales. Total: 14 piezas. Con IA, eso es 1 día de producción."
        },
        {
          "type": "list",
          "items": [
            "Lunes: tip educativo (carrusel)",
            "Miércoles: behind-the-scenes (reel)",
            "Viernes: testimonio o caso de éxito",
            "Sábado: contenido ligero/entretenimiento"
          ],
          "title": "Ejemplo de ritmo semanal"
        }
      ],
      "quiz": [
        {
          "id": "emp-l02-q1",
          "question": "¿Cuál es la distribución recomendada de pilares?",
          "options": [
            "100% promocional",
            "40% educativo, 30% entretenimiento, 20% inspiracional, 10% promocional",
            "Solo entretenimiento",
            "50% promocional, 50% educativo"
          ],
          "correctIndex": 1,
          "explanation": "Esta proporción equilibra valor y venta sin saturar."
        },
        {
          "id": "emp-l02-q2",
          "question": "¿Qué es un brief creativo?",
          "options": [
            "Un presupuesto de publicidad",
            "Documento con contexto de marca para generar contenido consistente",
            "Un contrato legal",
            "Un tipo de imagen"
          ],
          "correctIndex": 1,
          "explanation": "El brief alinea cada pieza con tu identidad."
        },
        {
          "id": "emp-l02-q3",
          "question": "¿Qué hacer ANTES de abrir herramientas de IA?",
          "options": [
            "Generar 100 imágenes al azar",
            "Definir estrategia, audiencia y pilares",
            "Copiar contenido de competidores",
            "Comprar seguidores"
          ],
          "correctIndex": 1,
          "explanation": "La estrategia guía cada decisión creativa."
        },
        {
          "id": "emp-l02-q4",
          "question": "¿Cuántos posts promocionales de 10 al mes?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional evita fatiga en la audiencia."
        },
        {
          "id": "emp-l02-q5",
          "question": "¿Qué pilar humaniza tu marca?",
          "options": [
            "Solo promocional",
            "Entretenimiento y behind-the-scenes",
            "Solo educativo",
            "Contenido sin rostro"
          ],
          "correctIndex": 1,
          "explanation": "El entretenimiento muestra el lado humano de tu negocio."
        }
      ]
    },
    {
      "id": "emp-l03",
      "lessonNumber": 3,
      "moduleNumber": 1,
      "moduleTitle": "Fundamentos IA y Marketing",
      "title": "Anatomía de un prompt efectivo",
      "durationMinutes": 60,
      "objectives": [
        "Dominar la estructura RCTF de prompts",
        "Escribir prompts que den resultados consistentes",
        "Iterar y refinar prompts como un profesional"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "prompt-craft"
        },
        {
          "type": "heading",
          "text": "¿Qué es un prompt?"
        },
        {
          "type": "paragraph",
          "text": "Un prompt es la instrucción que le das a una IA. Es la diferencia entre una imagen genérica y una pieza que parece hecha por un diseñador. Los mejores emprendedores no son los que tienen la herramienta más cara: son los que escriben mejores prompts."
        },
        {
          "type": "heading",
          "text": "La fórmula RCTF"
        },
        {
          "type": "list",
          "items": [
            "R — Rol: quién debe ser la IA (\"Actúa como director creativo de moda\")",
            "C — Contexto: información de tu negocio, audiencia, objetivo",
            "T — Tarea: qué debe hacer exactamente",
            "F — Formato: cómo quieres el resultado (lista, tabla, párrafo, JSON)"
          ],
          "title": "Estructura que nunca falla"
        },
        {
          "type": "prompt",
          "title": "Prompt RCTF completo",
          "text": "Rol: Eres un copywriter experto en Instagram para emprendedores latinoamericanos.\nContexto: Vendo cursos online de fotografía. Mi audiencia son mujeres 25-40 años que quieren mejorar sus fotos para redes.\nTarea: Escribe 5 captions para un carrusel sobre \"3 errores al tomar fotos con el celular\".\nFormato: Para cada caption incluye: hook (primera línea), desarrollo (3 líneas), CTA, y 5 hashtags relevantes."
        },
        {
          "type": "heading",
          "text": "Errores comunes en prompts"
        },
        {
          "type": "list",
          "items": [
            "Ser demasiado vago: \"hazme un post\" → sin contexto, resultado genérico",
            "No especificar formato: recibes párrafos cuando querías lista",
            "Olvidar restricciones: \"máximo 15 palabras\", \"sin emojis\", \"tono formal\"",
            "No iterar: el primer resultado rara vez es el final"
          ],
          "title": "Evita estos errores"
        },
        {
          "type": "tip",
          "text": "Guarda tus mejores prompts en un documento. En 3 meses tendrás una biblioteca que vale oro."
        },
        {
          "type": "heading",
          "text": "Iteración profesional"
        },
        {
          "type": "paragraph",
          "text": "Flujo: Prompt inicial → Evaluar resultado → Ajustar UNA variable → Regenerar. Cambia una cosa a la vez: si cambias rol, contexto, tarea y formato a la vez, no sabrás qué funcionó."
        },
        {
          "type": "prompt",
          "title": "Refinar un resultado",
          "text": "El resultado anterior está bien pero necesito ajustes:\n1. Haz los hooks más cortos (máximo 8 palabras)\n2. Agrega una pregunta al final de cada caption para generar comentarios\n3. Cambia el tono a más casual y cercano, como hablar con una amiga\nMantén la estructura pero aplica estos cambios."
        }
      ],
      "quiz": [
        {
          "id": "emp-l03-q1",
          "question": "¿Qué significa la R en RCTF?",
          "options": [
            "Resultado",
            "Rol",
            "Red",
            "Regla"
          ],
          "correctIndex": 1,
          "explanation": "Rol define la perspectiva y expertise de la IA."
        },
        {
          "id": "emp-l03-q2",
          "question": "¿Cuál es el error más común?",
          "options": [
            "Ser demasiado específico",
            "Ser demasiado vago sin contexto",
            "Usar formato lista",
            "Definir restricciones"
          ],
          "correctIndex": 1,
          "explanation": "Sin contexto la IA improvisa con información genérica."
        },
        {
          "id": "emp-l03-q3",
          "question": "¿Cómo iterar correctamente?",
          "options": [
            "Cambiar todo el prompt cada vez",
            "Cambiar UNA variable a la vez",
            "Nunca iterar",
            "Solo cambiar la herramienta"
          ],
          "correctIndex": 1,
          "explanation": "Así identificas qué ajuste mejora el resultado."
        },
        {
          "id": "emp-l03-q4",
          "question": "¿Qué incluye el Formato en RCTF?",
          "options": [
            "El precio del producto",
            "Cómo quieres el resultado: lista, tabla, párrafo",
            "La red social",
            "El color de fondo"
          ],
          "correctIndex": 1,
          "explanation": "El formato evita respuestas en estructura incorrecta."
        },
        {
          "id": "emp-l03-q5",
          "question": "¿Dónde guardar prompts exitosos?",
          "options": [
            "Solo en la memoria",
            "En una biblioteca/documento reutilizable",
            "No guardarlos",
            "Solo en capturas de pantalla"
          ],
          "correctIndex": 1,
          "explanation": "Una biblioteca de prompts acelera toda tu producción futura."
        }
      ]
    },
    {
      "id": "emp-l04",
      "lessonNumber": 4,
      "moduleNumber": 2,
      "moduleTitle": "Imágenes con IA",
      "title": "Introducción a generación de imágenes con IA",
      "durationMinutes": 60,
      "objectives": [
        "Comprender introducción a generación de imágenes con ia",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "image-gen"
        },
        {
          "type": "heading",
          "text": "Introducción a generación de imágenes con IA"
        },
        {
          "type": "paragraph",
          "text": "Aprende los fundamentos de crear imágenes con IA: tipos de prompts visuales, estilos, aspect ratios y composición. Esta lección forma parte del módulo \"Imágenes con IA\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 4",
          "text": "Aplica la técnica de esta lección (Introducción a generación de imágenes con IA) a tu negocio. Rol: experto en Imágenes con IA. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l04-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l04-q2",
          "question": "¿Cuál es el módulo de \"Introducción a generación de imágenes con IA\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Imágenes con IA",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 2: Imágenes con IA."
        },
        {
          "id": "emp-l04-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l04-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l04-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l05",
      "lessonNumber": 5,
      "moduleNumber": 2,
      "moduleTitle": "Imágenes con IA",
      "title": "Grok Imagine: la herramienta que debes dominar",
      "durationMinutes": 60,
      "objectives": [
        "Comprender grok imagine: la herramienta que debes dominar",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "grok-imagine"
        },
        {
          "type": "heading",
          "text": "Grok Imagine: la herramienta que debes dominar"
        },
        {
          "type": "paragraph",
          "text": "Domina Grok Imagine: la mejor herramienta para generar imágenes profesionales para redes sociales. Esta lección forma parte del módulo \"Imágenes con IA\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "Grok Imagine es nuestra herramienta #1 para emprendedores. A diferencia de otras herramientas, entiende prompts complejos en español, permite iteración conversacional (\"hazlo más minimalista\", \"cambia el fondo a blanco\", \"agrega mi logo aquí\") y genera imágenes listas para publicar en redes."
        },
        {
          "type": "heading",
          "text": "Anatomía de un prompt visual en Grok Imagine"
        },
        {
          "type": "list",
          "items": [
            "Sujeto: qué aparece en la imagen (producto, persona, escena)",
            "Estilo: fotográfico, ilustración, 3D, minimalista, editorial",
            "Iluminación: golden hour, estudio, neón, natural",
            "Composición: centrado, regla de tercios, flat lay, mockup",
            "Aspect ratio: 1:1 feed, 9:16 stories/reels, 4:5 Instagram",
            "Texto overlay: si necesitas texto en la imagen, especifícalo"
          ],
          "title": "Componentes del prompt visual"
        },
        {
          "type": "prompt",
          "title": "Prompt Grok Imagine — Post de producto",
          "text": "Imagen publicitaria para Instagram 1:1. Producto: botella de café cold brew artesanal. Estilo: fotografía de producto premium, fondo de mármol blanco con hojas verdes. Iluminación: softbox de estudio, sombras suaves. Composición: producto centrado, espacio arriba para texto. Mood: fresco, matutino, sofisticado. Sin marcas de agua."
        },
        {
          "type": "prompt",
          "title": "Iterar en Grok Imagine",
          "text": "La imagen anterior está bien pero: 1) haz el fondo más cálido (tonos beige), 2) agrega vapor saliendo de la botella, 3) cambia la iluminación a golden hour. Mantén el producto centrado."
        },
        {
          "type": "tip",
          "text": "En Grok Imagine describe SIEMPRE la iluminación y el mood. Esas dos variables cambian más el resultado que el sujeto mismo."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 5",
          "text": "Genera en Grok Imagine una imagen para mi negocio [describe negocio]. Estilo: [minimalista/fotográfico/ilustración]. Aspecto: 1:1 para Instagram. Elementos: [producto/servicio], fondo [color], texto overlay \"[tu frase]\". Si no queda bien, pide 3 variaciones cambiando solo el estilo de iluminación."
        },
        {
          "type": "tip",
          "text": "En Grok Imagine, describe la iluminación (\"golden hour\", \"estudio softbox\", \"neón cyberpunk\") — cambia drásticamente el resultado."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l05-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l05-q2",
          "question": "¿Cuál es el módulo de \"Grok Imagine: la herramienta que debes dominar\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Imágenes con IA",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 2: Imágenes con IA."
        },
        {
          "id": "emp-l05-q3",
          "question": "¿Por qué Grok Imagine es nuestra recomendación #1?",
          "options": [
            "Es la más cara",
            "Comprensión de español, velocidad, edición iterativa y calidad para redes",
            "Solo funciona en inglés",
            "No permite iterar"
          ],
          "correctIndex": 1,
          "explanation": "Grok Imagine destaca en calidad y flujo de trabajo para emprendedores."
        },
        {
          "id": "emp-l05-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l05-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l06",
      "lessonNumber": 6,
      "moduleNumber": 2,
      "moduleTitle": "Imágenes con IA",
      "title": "Midjourney, DALL-E y alternativas",
      "durationMinutes": 60,
      "objectives": [
        "Comprender midjourney, dall-e y alternativas",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "image-gen"
        },
        {
          "type": "heading",
          "text": "Midjourney, DALL-E y alternativas"
        },
        {
          "type": "paragraph",
          "text": "Compara herramientas y sabe cuándo usar cada una según tu necesidad y presupuesto. Esta lección forma parte del módulo \"Imágenes con IA\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 6",
          "text": "Aplica la técnica de esta lección (Midjourney, DALL-E y alternativas) a tu negocio. Rol: experto en Imágenes con IA. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l06-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l06-q2",
          "question": "¿Cuál es el módulo de \"Midjourney, DALL-E y alternativas\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Imágenes con IA",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 2: Imágenes con IA."
        },
        {
          "id": "emp-l06-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l06-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l06-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l07",
      "lessonNumber": 7,
      "moduleNumber": 2,
      "moduleTitle": "Imágenes con IA",
      "title": "Branding visual consistente con IA",
      "durationMinutes": 60,
      "objectives": [
        "Comprender branding visual consistente con ia",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "image-gen"
        },
        {
          "type": "heading",
          "text": "Branding visual consistente con IA"
        },
        {
          "type": "paragraph",
          "text": "Crea un sistema visual coherente: paleta, estilos, plantillas y consistencia de marca. Esta lección forma parte del módulo \"Imágenes con IA\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 7",
          "text": "Aplica la técnica de esta lección (Branding visual consistente con IA) a tu negocio. Rol: experto en Imágenes con IA. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l07-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l07-q2",
          "question": "¿Cuál es el módulo de \"Branding visual consistente con IA\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Imágenes con IA",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 2: Imágenes con IA."
        },
        {
          "id": "emp-l07-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l07-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l07-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l08",
      "lessonNumber": 8,
      "moduleNumber": 3,
      "moduleTitle": "Video con IA",
      "title": "Video corto para redes: formatos 2026",
      "durationMinutes": 60,
      "objectives": [
        "Comprender video corto para redes: formatos 2026",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "video-edit"
        },
        {
          "type": "heading",
          "text": "Video corto para redes: formatos 2026"
        },
        {
          "type": "paragraph",
          "text": "Dominio de Reels, TikToks y Shorts: formatos, duraciones y tendencias actuales. Esta lección forma parte del módulo \"Video con IA\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 8",
          "text": "Aplica la técnica de esta lección (Video corto para redes: formatos 2026) a tu negocio. Rol: experto en Video con IA. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l08-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l08-q2",
          "question": "¿Cuál es el módulo de \"Video corto para redes: formatos 2026\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Video con IA",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 3: Video con IA."
        },
        {
          "id": "emp-l08-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l08-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l08-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l09",
      "lessonNumber": 9,
      "moduleNumber": 3,
      "moduleTitle": "Video con IA",
      "title": "Generación de video con IA",
      "durationMinutes": 60,
      "objectives": [
        "Comprender generación de video con ia",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "video-edit"
        },
        {
          "type": "heading",
          "text": "Generación de video con IA"
        },
        {
          "type": "paragraph",
          "text": "Runway, Kling, Sora y herramientas de generación de video desde texto o imagen. Esta lección forma parte del módulo \"Video con IA\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 9",
          "text": "Aplica la técnica de esta lección (Generación de video con IA) a tu negocio. Rol: experto en Video con IA. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l09-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l09-q2",
          "question": "¿Cuál es el módulo de \"Generación de video con IA\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Video con IA",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 3: Video con IA."
        },
        {
          "id": "emp-l09-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l09-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l09-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l10",
      "lessonNumber": 10,
      "moduleNumber": 3,
      "moduleTitle": "Video con IA",
      "title": "Edición de video asistida por IA",
      "durationMinutes": 60,
      "objectives": [
        "Comprender edición de video asistida por ia",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "video-edit"
        },
        {
          "type": "heading",
          "text": "Edición de video asistida por IA"
        },
        {
          "type": "paragraph",
          "text": "CapCut AI, Descript y flujos de edición que reducen horas a minutos. Esta lección forma parte del módulo \"Video con IA\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 10",
          "text": "Aplica la técnica de esta lección (Edición de video asistida por IA) a tu negocio. Rol: experto en Video con IA. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l10-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l10-q2",
          "question": "¿Cuál es el módulo de \"Edición de video asistida por IA\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Video con IA",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 3: Video con IA."
        },
        {
          "id": "emp-l10-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l10-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l10-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l11",
      "lessonNumber": 11,
      "moduleNumber": 3,
      "moduleTitle": "Video con IA",
      "title": "Subtítulos, voz y música con IA",
      "durationMinutes": 60,
      "objectives": [
        "Comprender subtítulos, voz y música con ia",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "video-edit"
        },
        {
          "type": "heading",
          "text": "Subtítulos, voz y música con IA"
        },
        {
          "type": "paragraph",
          "text": "ElevenLabs, subtítulos automáticos y música libre de derechos con IA. Esta lección forma parte del módulo \"Video con IA\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 11",
          "text": "Aplica la técnica de esta lección (Subtítulos, voz y música con IA) a tu negocio. Rol: experto en Video con IA. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l11-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l11-q2",
          "question": "¿Cuál es el módulo de \"Subtítulos, voz y música con IA\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Video con IA",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 3: Video con IA."
        },
        {
          "id": "emp-l11-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l11-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l11-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l12",
      "lessonNumber": 12,
      "moduleNumber": 4,
      "moduleTitle": "Contenido por red social",
      "title": "Instagram y Reels que convierten",
      "durationMinutes": 60,
      "objectives": [
        "Comprender instagram y reels que convierten",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "social-media"
        },
        {
          "type": "heading",
          "text": "Instagram y Reels que convierten"
        },
        {
          "type": "paragraph",
          "text": "Estrategia específica para Instagram: carruseles, reels, stories y algoritmo. Esta lección forma parte del módulo \"Contenido por red social\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 12",
          "text": "Aplica la técnica de esta lección (Instagram y Reels que convierten) a tu negocio. Rol: experto en Contenido por red social. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l12-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l12-q2",
          "question": "¿Cuál es el módulo de \"Instagram y Reels que convierten\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Contenido por red social",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 4: Contenido por red social."
        },
        {
          "id": "emp-l12-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l12-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l12-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l13",
      "lessonNumber": 13,
      "moduleNumber": 4,
      "moduleTitle": "Contenido por red social",
      "title": "TikTok: hooks y guiones con IA",
      "durationMinutes": 60,
      "objectives": [
        "Comprender tiktok: hooks y guiones con ia",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "social-media"
        },
        {
          "type": "heading",
          "text": "TikTok: hooks y guiones con IA"
        },
        {
          "type": "paragraph",
          "text": "Crear contenido viral en TikTok: hooks de 3 segundos, tendencias y guiones. Esta lección forma parte del módulo \"Contenido por red social\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 13",
          "text": "Aplica la técnica de esta lección (TikTok: hooks y guiones con IA) a tu negocio. Rol: experto en Contenido por red social. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l13-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l13-q2",
          "question": "¿Cuál es el módulo de \"TikTok: hooks y guiones con IA\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Contenido por red social",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 4: Contenido por red social."
        },
        {
          "id": "emp-l13-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l13-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l13-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l14",
      "lessonNumber": 14,
      "moduleNumber": 4,
      "moduleTitle": "Contenido por red social",
      "title": "LinkedIn para emprendedores B2B",
      "durationMinutes": 60,
      "objectives": [
        "Comprender linkedin para emprendedores b2b",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "social-media"
        },
        {
          "type": "heading",
          "text": "LinkedIn para emprendedores B2B"
        },
        {
          "type": "paragraph",
          "text": "Contenido profesional que genera leads y autoridad en LinkedIn. Esta lección forma parte del módulo \"Contenido por red social\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 14",
          "text": "Aplica la técnica de esta lección (LinkedIn para emprendedores B2B) a tu negocio. Rol: experto en Contenido por red social. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l14-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l14-q2",
          "question": "¿Cuál es el módulo de \"LinkedIn para emprendedores B2B\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Contenido por red social",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 4: Contenido por red social."
        },
        {
          "id": "emp-l14-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l14-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l14-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l15",
      "lessonNumber": 15,
      "moduleNumber": 4,
      "moduleTitle": "Contenido por red social",
      "title": "Facebook, WhatsApp Business y comunidades",
      "durationMinutes": 60,
      "objectives": [
        "Comprender facebook, whatsapp business y comunidades",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "social-media"
        },
        {
          "type": "heading",
          "text": "Facebook, WhatsApp Business y comunidades"
        },
        {
          "type": "paragraph",
          "text": "Estrategia para Facebook, grupos y WhatsApp Business con IA. Esta lección forma parte del módulo \"Contenido por red social\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 15",
          "text": "Aplica la técnica de esta lección (Facebook, WhatsApp Business y comunidades) a tu negocio. Rol: experto en Contenido por red social. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l15-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l15-q2",
          "question": "¿Cuál es el módulo de \"Facebook, WhatsApp Business y comunidades\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Contenido por red social",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 4: Contenido por red social."
        },
        {
          "id": "emp-l15-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l15-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l15-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l16",
      "lessonNumber": 16,
      "moduleNumber": 5,
      "moduleTitle": "Producción y escalado",
      "title": "Calendario editorial automatizado",
      "durationMinutes": 60,
      "objectives": [
        "Comprender calendario editorial automatizado",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "calendar"
        },
        {
          "type": "heading",
          "text": "Calendario editorial automatizado"
        },
        {
          "type": "paragraph",
          "text": "Planifica un mes de contenido en un día usando IA y plantillas. Esta lección forma parte del módulo \"Producción y escalado\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 16",
          "text": "Aplica la técnica de esta lección (Calendario editorial automatizado) a tu negocio. Rol: experto en Producción y escalado. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l16-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l16-q2",
          "question": "¿Cuál es el módulo de \"Calendario editorial automatizado\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Producción y escalado",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 5: Producción y escalado."
        },
        {
          "id": "emp-l16-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l16-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l16-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l17",
      "lessonNumber": 17,
      "moduleNumber": 5,
      "moduleTitle": "Producción y escalado",
      "title": "Copywriting, CTAs y captions que venden",
      "durationMinutes": 60,
      "objectives": [
        "Comprender copywriting, ctas y captions que venden",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "prompt-craft"
        },
        {
          "type": "heading",
          "text": "Copywriting, CTAs y captions que venden"
        },
        {
          "type": "paragraph",
          "text": "Escribe textos que convierten: fórmulas PAS, AIDA, CTAs irresistibles. Esta lección forma parte del módulo \"Producción y escalado\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 17",
          "text": "Aplica la técnica de esta lección (Copywriting, CTAs y captions que venden) a tu negocio. Rol: experto en Producción y escalado. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l17-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l17-q2",
          "question": "¿Cuál es el módulo de \"Copywriting, CTAs y captions que venden\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Producción y escalado",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 5: Producción y escalado."
        },
        {
          "id": "emp-l17-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l17-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l17-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    },
    {
      "id": "emp-l18",
      "lessonNumber": 18,
      "moduleNumber": 5,
      "moduleTitle": "Producción y escalado",
      "title": "Flujo completo: de la idea al post publicado",
      "durationMinutes": 60,
      "objectives": [
        "Comprender flujo completo: de la idea al post publicado",
        "Aplicar técnicas en un caso real de tu negocio",
        "Completar el ejercicio práctico de la lección"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "workflow"
        },
        {
          "type": "heading",
          "text": "Flujo completo: de la idea al post publicado"
        },
        {
          "type": "paragraph",
          "text": "Integra todo: idea → imagen → video → copy → publicación en 60 minutos. Esta lección forma parte del módulo \"Producción y escalado\" y está diseñada para 60 minutos de estudio: 25 min de lectura, 25 min de práctica y 10 min de quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "La clave no es memorizar botones sino entender el principio: define qué quieres lograr, escribe un prompt con RCTF, evalúa el resultado y refina. Cada herramienta tiene fortalezas distintas."
        },
        {
          "type": "heading",
          "text": "Ejercicio práctico"
        },
        {
          "type": "paragraph",
          "text": "Abre tu herramienta de IA y aplica lo aprendido con TU negocio real. No uses ejemplos genéricos. El aprendizaje se consolida cuando produces algo que puedas publicar."
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 18",
          "text": "Aplica la técnica de esta lección (Flujo completo: de la idea al post publicado) a tu negocio. Rol: experto en Producción y escalado. Contexto: [tu negocio y audiencia]. Tarea: genera un entregable concreto que puedas usar esta semana. Formato: paso a paso numerado con resultado final."
        },
        {
          "type": "tip",
          "text": "Publica aunque no sea perfecto. El algoritmo premia la consistencia más que la perfección."
        },
        {
          "type": "list",
          "items": [
            "Revisa el material dos veces si algo no quedó claro",
            "Toma notas de los prompts que te funcionaron",
            "Comparte dudas en la comunidad de Plago Academy"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "emp-l18-q1",
          "question": "¿Cuánto dura esta lección?",
          "options": [
            "15 minutos",
            "30 minutos",
            "60 minutos",
            "2 horas"
          ],
          "correctIndex": 2,
          "explanation": "Cada lección está diseñada para 60 minutos de formación."
        },
        {
          "id": "emp-l18-q2",
          "question": "¿Cuál es el módulo de \"Flujo completo: de la idea al post publicado\"?",
          "options": [
            "Fundamentos IA y Marketing",
            "Imágenes con IA",
            "Producción y escalado",
            "Producción y escalado"
          ],
          "correctIndex": 2,
          "explanation": "Esta lección pertenece al módulo 5: Producción y escalado."
        },
        {
          "id": "emp-l18-q3",
          "question": "¿Qué estructura usar para prompts?",
          "options": [
            "Solo una palabra",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Copiar prompts de internet sin adaptar",
            "No usar prompts"
          ],
          "correctIndex": 1,
          "explanation": "RCTF es la estructura base de prompts efectivos."
        },
        {
          "id": "emp-l18-q4",
          "question": "¿Qué hacer después de leer la lección?",
          "options": [
            "Ir directo al quiz sin practicar",
            "Aplicar el ejercicio práctico con tu negocio real",
            "Copiar contenido de otro emprendedor",
            "Esperar al examen final"
          ],
          "correctIndex": 1,
          "explanation": "La práctica con tu negocio real consolida el aprendizaje."
        },
        {
          "id": "emp-l18-q5",
          "question": "¿Cuánto contenido promocional recomendamos de 10 posts?",
          "options": [
            "10",
            "5",
            "1",
            "0"
          ],
          "correctIndex": 2,
          "explanation": "Solo 10% promocional mantiene el equilibrio en tu estrategia."
        }
      ]
    }
  ],
  "finalExam": [
    {
      "id": "emp-final-q1",
      "question": "¿Qué significa RCTF?",
      "options": [
        "Red, Copy, Text, Format",
        "Rol, Contexto, Tarea, Formato",
        "Real, Creative, Tech, Future",
        "Random, Creative, Fast, Test"
      ],
      "correctIndex": 1,
      "explanation": "RCTF es la estructura fundamental de prompts."
    },
    {
      "id": "emp-final-q2",
      "question": "¿Herramienta #1 para imágenes según Plago Academy?",
      "options": [
        "Excel",
        "Grok Imagine",
        "Calculadora",
        "Bloc de notas"
      ],
      "correctIndex": 1,
      "explanation": "Grok Imagine es nuestra recomendación principal."
    },
    {
      "id": "emp-final-q3",
      "question": "Distribución de pilares de contenido correcta:",
      "options": [
        "100% promocional",
        "40-30-20-10 educativo-entretenimiento-inspiracional-promocional",
        "Solo educativo",
        "50-50"
      ],
      "correctIndex": 1,
      "explanation": "La regla 4-3-2-1 equilibra valor y venta."
    },
    {
      "id": "emp-final-q4",
      "question": "¿Qué es un hook?",
      "options": [
        "Un gancho visual o textual que captura atención en 3 segundos",
        "Un tipo de hashtag",
        "Un filtro de Instagram",
        "Un formato de video 4K"
      ],
      "correctIndex": 0,
      "explanation": "El hook decide si el usuario sigue viendo o scrollea."
    },
    {
      "id": "emp-final-q5",
      "question": "Aspect ratio para post cuadrado Instagram:",
      "options": [
        "16:9",
        "9:16",
        "1:1",
        "4:5"
      ],
      "correctIndex": 2,
      "explanation": "1:1 es el formato clásico de feed cuadrado."
    },
    {
      "id": "emp-final-q6",
      "question": "¿Para qué sirve un brief creativo?",
      "options": [
        "Calcular impuestos",
        "Dar contexto de marca para contenido consistente",
        "Enviar emails",
        "Editar video"
      ],
      "correctIndex": 1,
      "explanation": "El brief alinea cada pieza con tu identidad."
    },
    {
      "id": "emp-final-q7",
      "question": "Herramienta de video generativo mencionada:",
      "options": [
        "Runway",
        "PowerPoint",
        "Word",
        "Outlook"
      ],
      "correctIndex": 0,
      "explanation": "Runway genera y edita video con IA."
    },
    {
      "id": "emp-final-q8",
      "question": "¿Cómo iterar prompts correctamente?",
      "options": [
        "Cambiar todo a la vez",
        "Una variable a la vez",
        "Nunca iterar",
        "Solo cambiar de herramienta"
      ],
      "correctIndex": 1,
      "explanation": "Cambiar una variable identifica qué funciona."
    },
    {
      "id": "emp-final-q9",
      "question": "Formato vertical para Reels/TikTok:",
      "options": [
        "1:1",
        "16:9",
        "9:16",
        "4:3"
      ],
      "correctIndex": 2,
      "explanation": "9:16 es el formato vertical de móvil."
    },
    {
      "id": "emp-final-q10",
      "question": "Fórmula de copy PAS significa:",
      "options": [
        "Problema, Agitación, Solución",
        "Publicar, Analizar, Seguir",
        "Producto, Audiencia, Servicio",
        "Prompt, Acción, Salida"
      ],
      "correctIndex": 0,
      "explanation": "PAS es Problem-Agitate-Solution."
    },
    {
      "id": "emp-final-q11",
      "question": "¿Qué NO debe hacer un emprendedor con IA?",
      "options": [
        "Definir estrategia primero",
        "Delegar toda la estrategia a la IA",
        "Guardar prompts exitosos",
        "Probar herramientas"
      ],
      "correctIndex": 1,
      "explanation": "La estrategia siempre es humana."
    },
    {
      "id": "emp-final-q12",
      "question": "CapCut se usa principalmente para:",
      "options": [
        "Hojas de cálculo",
        "Edición de video con IA",
        "Correo electrónico",
        "Base de datos"
      ],
      "correctIndex": 1,
      "explanation": "CapCut incluye edición y efectos con IA."
    },
    {
      "id": "emp-final-q13",
      "question": "LinkedIn es ideal para:",
      "options": [
        "Solo memes",
        "Emprendedores B2B y autoridad profesional",
        "Solo videos de baile",
        "Contenido sin texto"
      ],
      "correctIndex": 1,
      "explanation": "LinkedIn construye autoridad y leads B2B."
    },
    {
      "id": "emp-final-q14",
      "question": "Calendario editorial sirve para:",
      "options": [
        "Planificar contenido con anticipación",
        "Calcular nómina",
        "Enviar facturas",
        "Gestionar inventario físico"
      ],
      "correctIndex": 0,
      "explanation": "Organiza qué publicar y cuándo."
    },
    {
      "id": "emp-final-q15",
      "question": "CTA significa:",
      "options": [
        "Call To Action — llamada a la acción",
        "Creative Text Asset",
        "Content Type A",
        "Copy Template Archive"
      ],
      "correctIndex": 0,
      "explanation": "CTA indica al usuario qué hacer: comprar, comentar, seguir."
    },
    {
      "id": "emp-final-q16",
      "question": "ElevenLabs se usa para:",
      "options": [
        "Voz sintética con IA",
        "Editar Excel",
        "Crear PDFs",
        "Diseñar logos"
      ],
      "correctIndex": 0,
      "explanation": "ElevenLabs genera voces realistas con IA."
    },
    {
      "id": "emp-final-q17",
      "question": "¿Qué pilar humaniza la marca?",
      "options": [
        "Solo promocional",
        "Entretenimiento y behind-the-scenes",
        "Solo datos técnicos",
        "Contenido sin contexto"
      ],
      "correctIndex": 1,
      "explanation": "Muestra el lado humano del negocio."
    },
    {
      "id": "emp-final-q18",
      "question": "Flujo completo de producción:",
      "options": [
        "Idea → producción con IA → publicación",
        "Solo publicar sin plan",
        "Copiar competencia",
        "Esperar inspiración"
      ],
      "correctIndex": 0,
      "explanation": "Un flujo sistemático escala tu contenido."
    },
    {
      "id": "emp-final-q19",
      "question": "¿Cuántas horas tiene este curso?",
      "options": [
        "5",
        "10",
        "18",
        "40"
      ],
      "correctIndex": 2,
      "explanation": "El curso tiene 18 horas de formación (18 lecciones × 60 min)."
    },
    {
      "id": "emp-final-q20",
      "question": "Puntaje mínimo para aprobar:",
      "options": [
        "50%",
        "70%",
        "90%",
        "100%"
      ],
      "correctIndex": 1,
      "explanation": "Se requiere 70% en quizzes y examen final."
    }
  ],
  "passingScore": 70
} as Course;
