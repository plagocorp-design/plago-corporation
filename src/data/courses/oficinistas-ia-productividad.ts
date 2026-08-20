import type { Course } from '../../types/academy';

export const oficinistasCourse: Course = {
  "id": "oficinistas-ia-productividad",
  "title": "IA para Oficinistas: Productividad Inteligente",
  "subtitle": "Optimiza procesos, lee archivos enormes y domina la IA para el trabajo de oficina.",
  "description": "Curso de 18 horas para personal de oficina: prompts profesionales, resumen de documentos, emails, Excel, presentaciones, seguridad de datos y flujo de trabajo optimizado. Quiz por lección y examen final.",
  "instructor": "David Jaimes",
  "durationHours": 18,
  "level": "Principiante",
  "format": "Autogestionado",
  "image": "💼",
  "coverImage": "/images/curso-oficinistas-ia.svg",
  "tags": [
    "Oficina",
    "Productividad",
    "Documentos",
    "18 Horas"
  ],
  "color": "border-white/30 hover:border-neon-red",
  "audience": "Asistentes administrativos, secretarias, coordinadores y personal de oficina",
  "outcomes": [
    "Pedir a la IA exactamente lo que necesitas con prompts RCTF",
    "Resumir documentos largos y extraer datos a tablas",
    "Redactar emails, actas y presentaciones profesionales",
    "Automatizar tareas repetitivas en Excel y organización",
    "Diseñar un flujo de trabajo diario optimizado con IA"
  ],
  "modules": [
    {
      "number": 1,
      "title": "Fundamentos IA en la Oficina",
      "description": "Prompts, seguridad y primeros pasos",
      "lessonIds": [
        "ofi-l01",
        "ofi-l02",
        "ofi-l03"
      ]
    },
    {
      "number": 2,
      "title": "Documentos y Archivos",
      "description": "PDFs, Excel, resúmenes y comparaciones",
      "lessonIds": [
        "ofi-l04",
        "ofi-l05",
        "ofi-l06",
        "ofi-l07"
      ]
    },
    {
      "number": 3,
      "title": "Comunicación Profesional",
      "description": "Emails, presentaciones, actas y traducción",
      "lessonIds": [
        "ofi-l08",
        "ofi-l09",
        "ofi-l10",
        "ofi-l11"
      ]
    },
    {
      "number": 4,
      "title": "Automatización",
      "description": "Excel, plantillas, calendario y organización",
      "lessonIds": [
        "ofi-l12",
        "ofi-l13",
        "ofi-l14",
        "ofi-l15"
      ]
    },
    {
      "number": 5,
      "title": "Productividad Avanzada",
      "description": "Clientes, reportes y flujo optimizado",
      "lessonIds": [
        "ofi-l16",
        "ofi-l17",
        "ofi-l18"
      ]
    }
  ],
  "lessons": [
    {
      "id": "ofi-l01",
      "lessonNumber": 1,
      "moduleNumber": 1,
      "moduleTitle": "Fundamentos IA en la Oficina",
      "title": "La IA en la oficina moderna: qué es y qué no es",
      "durationMinutes": 60,
      "objectives": [
        "Dominar la ia en la oficina moderna: qué es y qué no es",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "ai-brain"
        },
        {
          "type": "heading",
          "text": "La IA en la oficina moderna: qué es y qué no es"
        },
        {
          "type": "paragraph",
          "text": "Entiende qué puede y qué no puede hacer la IA en tu trabajo diario de oficina. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 1",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: La IA en la oficina moderna: qué es y qué no es].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l01-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l01-q2",
          "question": "¿A qué módulo pertenece \"La IA en la oficina moderna: qué es y qué no es\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Fundamentos IA en la Oficina",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 1: Fundamentos IA en la Oficina."
        },
        {
          "id": "ofi-l01-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l01-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l01-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l02",
      "lessonNumber": 2,
      "moduleNumber": 1,
      "moduleTitle": "Fundamentos IA en la Oficina",
      "title": "Cómo pedirle cosas a la IA: el arte del prompt profesional",
      "durationMinutes": 60,
      "objectives": [
        "Dominar cómo pedirle cosas a la ia: el arte del prompt profesional",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "prompt-craft"
        },
        {
          "type": "heading",
          "text": "Cómo pedirle cosas a la IA: el arte del prompt profesional"
        },
        {
          "type": "paragraph",
          "text": "Aprende a comunicarte con la IA para obtener exactamente lo que necesitas. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "La fórmula RCTF para oficina"
        },
        {
          "type": "list",
          "items": [
            "R — Rol: \"Actúa como asistente ejecutivo senior\"",
            "C — Contexto: empresa, departamento, situación",
            "T — Tarea: qué necesitas exactamente",
            "F — Formato: email, tabla, lista, resumen ejecutivo"
          ],
          "title": "Estructura profesional"
        },
        {
          "type": "prompt",
          "title": "Pedir un resumen ejecutivo",
          "text": "Rol: Asistente ejecutivo con 10 años de experiencia.\nContexto: Trabajo en [empresa/departamento]. Recibí un informe de [tema] de [X] páginas.\nTarea: Resume en máximo 1 página: hallazgos principales, riesgos, recomendaciones y próximos pasos.\nFormato: Resumen ejecutivo con viñetas, tono formal, listo para enviar a mi jefe."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 2",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Cómo pedirle cosas a la IA: el arte del prompt profesional].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l02-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l02-q2",
          "question": "¿A qué módulo pertenece \"Cómo pedirle cosas a la IA: el arte del prompt profesional\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Fundamentos IA en la Oficina",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 1: Fundamentos IA en la Oficina."
        },
        {
          "id": "ofi-l02-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l02-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l02-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l03",
      "lessonNumber": 3,
      "moduleNumber": 1,
      "moduleTitle": "Fundamentos IA en la Oficina",
      "title": "Seguridad y confidencialidad: qué NO compartir con la IA",
      "durationMinutes": 60,
      "objectives": [
        "Dominar seguridad y confidencialidad: qué no compartir con la ia",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "security"
        },
        {
          "type": "heading",
          "text": "Seguridad y confidencialidad: qué NO compartir con la IA"
        },
        {
          "type": "paragraph",
          "text": "Protege información sensible de tu empresa al usar herramientas de IA. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Datos que NUNCA debes compartir con IA pública"
        },
        {
          "type": "list",
          "items": [
            "Contraseñas y credenciales",
            "Datos personales de empleados (cédulas, salarios, evaluaciones)",
            "Información financiera confidencial no pública",
            "Contratos con cláusulas de confidencialidad",
            "Datos de clientes sin anonimizar",
            "Secretos comerciales y estrategias no publicadas"
          ],
          "title": "Lista roja"
        },
        {
          "type": "tip",
          "text": "Antes de pegar un documento en ChatGPT, pregúntate: \"¿Mi jefe estaría de acuerdo con que esto esté en un servidor externo?\" Si la respuesta es no, anonimiza o usa IA local."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 3",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Seguridad y confidencialidad: qué NO compartir con la IA].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l03-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l03-q2",
          "question": "¿A qué módulo pertenece \"Seguridad y confidencialidad: qué NO compartir con la IA\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Fundamentos IA en la Oficina",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 1: Fundamentos IA en la Oficina."
        },
        {
          "id": "ofi-l03-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l03-q4",
          "question": "¿Qué NO compartir con IA pública?",
          "options": [
            "Datos públicos",
            "Salarios, contraseñas y datos confidenciales",
            "Plantillas genéricas",
            "Preguntas generales"
          ],
          "correctIndex": 1,
          "explanation": "La confidencialidad es crítica en entornos de oficina."
        },
        {
          "id": "ofi-l03-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l04",
      "lessonNumber": 4,
      "moduleNumber": 2,
      "moduleTitle": "Documentos y Archivos",
      "title": "Resumir documentos largos en minutos",
      "durationMinutes": 60,
      "objectives": [
        "Dominar resumir documentos largos en minutos",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "office-docs"
        },
        {
          "type": "heading",
          "text": "Resumir documentos largos en minutos"
        },
        {
          "type": "paragraph",
          "text": "Técnicas para condensar informes de 50+ páginas en resúmenes accionables. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 4",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Resumir documentos largos en minutos].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l04-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l04-q2",
          "question": "¿A qué módulo pertenece \"Resumir documentos largos en minutos\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Documentos y Archivos",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 2: Documentos y Archivos."
        },
        {
          "id": "ofi-l04-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l04-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l04-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l05",
      "lessonNumber": 5,
      "moduleNumber": 2,
      "moduleTitle": "Documentos y Archivos",
      "title": "Leer PDFs, Excel y archivos masivos con IA",
      "durationMinutes": 60,
      "objectives": [
        "Dominar leer pdfs, excel y archivos masivos con ia",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "office-docs"
        },
        {
          "type": "heading",
          "text": "Leer PDFs, Excel y archivos masivos con IA"
        },
        {
          "type": "paragraph",
          "text": "Extrae información clave de archivos pesados sin leerlos página por página. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 5",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Leer PDFs, Excel y archivos masivos con IA].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l05-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l05-q2",
          "question": "¿A qué módulo pertenece \"Leer PDFs, Excel y archivos masivos con IA\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Documentos y Archivos",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 2: Documentos y Archivos."
        },
        {
          "id": "ofi-l05-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l05-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l05-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l06",
      "lessonNumber": 6,
      "moduleNumber": 2,
      "moduleTitle": "Documentos y Archivos",
      "title": "Extraer datos de informes y convertirlos a tablas",
      "durationMinutes": 60,
      "objectives": [
        "Dominar extraer datos de informes y convertirlos a tablas",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "excel-automation"
        },
        {
          "type": "heading",
          "text": "Extraer datos de informes y convertirlos a tablas"
        },
        {
          "type": "paragraph",
          "text": "Transforma texto y PDFs en tablas organizadas listas para Excel. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 6",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Extraer datos de informes y convertirlos a tablas].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l06-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l06-q2",
          "question": "¿A qué módulo pertenece \"Extraer datos de informes y convertirlos a tablas\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Documentos y Archivos",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 2: Documentos y Archivos."
        },
        {
          "id": "ofi-l06-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l06-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l06-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l07",
      "lessonNumber": 7,
      "moduleNumber": 2,
      "moduleTitle": "Documentos y Archivos",
      "title": "Comparar versiones de documentos",
      "durationMinutes": 60,
      "objectives": [
        "Dominar comparar versiones de documentos",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "office-docs"
        },
        {
          "type": "heading",
          "text": "Comparar versiones de documentos"
        },
        {
          "type": "paragraph",
          "text": "Identifica cambios entre borradores, contratos y versiones de informes. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 7",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Comparar versiones de documentos].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l07-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l07-q2",
          "question": "¿A qué módulo pertenece \"Comparar versiones de documentos\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Documentos y Archivos",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 2: Documentos y Archivos."
        },
        {
          "id": "ofi-l07-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l07-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l07-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l08",
      "lessonNumber": 8,
      "moduleNumber": 3,
      "moduleTitle": "Comunicación Profesional",
      "title": "Redactar correos profesionales con IA",
      "durationMinutes": 60,
      "objectives": [
        "Dominar redactar correos profesionales con ia",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "communication"
        },
        {
          "type": "heading",
          "text": "Redactar correos profesionales con IA"
        },
        {
          "type": "paragraph",
          "text": "Emails claros, persuasivos y con el tono correcto para cada situación. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 8",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Redactar correos profesionales con IA].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l08-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l08-q2",
          "question": "¿A qué módulo pertenece \"Redactar correos profesionales con IA\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Comunicación Profesional",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 3: Comunicación Profesional."
        },
        {
          "id": "ofi-l08-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l08-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l08-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l09",
      "lessonNumber": 9,
      "moduleNumber": 3,
      "moduleTitle": "Comunicación Profesional",
      "title": "Crear presentaciones con IA",
      "durationMinutes": 60,
      "objectives": [
        "Dominar crear presentaciones con ia",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "communication"
        },
        {
          "type": "heading",
          "text": "Crear presentaciones con IA"
        },
        {
          "type": "paragraph",
          "text": "PowerPoint y Google Slides: estructura, contenido y diseño asistido. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 9",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Crear presentaciones con IA].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l09-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l09-q2",
          "question": "¿A qué módulo pertenece \"Crear presentaciones con IA\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Comunicación Profesional",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 3: Comunicación Profesional."
        },
        {
          "id": "ofi-l09-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l09-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l09-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l10",
      "lessonNumber": 10,
      "moduleNumber": 3,
      "moduleTitle": "Comunicación Profesional",
      "title": "Actas de reunión automáticas",
      "durationMinutes": 60,
      "objectives": [
        "Dominar actas de reunión automáticas",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "communication"
        },
        {
          "type": "heading",
          "text": "Actas de reunión automáticas"
        },
        {
          "type": "paragraph",
          "text": "Convierte notas o transcripciones en actas formales y organizadas. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 10",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Actas de reunión automáticas].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l10-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l10-q2",
          "question": "¿A qué módulo pertenece \"Actas de reunión automáticas\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Comunicación Profesional",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 3: Comunicación Profesional."
        },
        {
          "id": "ofi-l10-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l10-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l10-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l11",
      "lessonNumber": 11,
      "moduleNumber": 3,
      "moduleTitle": "Comunicación Profesional",
      "title": "Traducción y corrección de textos",
      "durationMinutes": 60,
      "objectives": [
        "Dominar traducción y corrección de textos",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "communication"
        },
        {
          "type": "heading",
          "text": "Traducción y corrección de textos"
        },
        {
          "type": "paragraph",
          "text": "Traduce y corrige documentos manteniendo tono profesional. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 11",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Traducción y corrección de textos].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l11-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l11-q2",
          "question": "¿A qué módulo pertenece \"Traducción y corrección de textos\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Comunicación Profesional",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 3: Comunicación Profesional."
        },
        {
          "id": "ofi-l11-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l11-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l11-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l12",
      "lessonNumber": 12,
      "moduleNumber": 4,
      "moduleTitle": "Automatización",
      "title": "Automatizar tareas repetitivas en Excel/Sheets",
      "durationMinutes": 60,
      "objectives": [
        "Dominar automatizar tareas repetitivas en excel/sheets",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "excel-automation"
        },
        {
          "type": "heading",
          "text": "Automatizar tareas repetitivas en Excel/Sheets"
        },
        {
          "type": "paragraph",
          "text": "Fórmulas, macros conceptuales y prompts para hojas de cálculo. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 12",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Automatizar tareas repetitivas en Excel/Sheets].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l12-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l12-q2",
          "question": "¿A qué módulo pertenece \"Automatizar tareas repetitivas en Excel/Sheets\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Automatización",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 4: Automatización."
        },
        {
          "id": "ofi-l12-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l12-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l12-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l13",
      "lessonNumber": 13,
      "moduleNumber": 4,
      "moduleTitle": "Automatización",
      "title": "Organizar información: carpetas, etiquetas y búsqueda",
      "durationMinutes": 60,
      "objectives": [
        "Dominar organizar información: carpetas, etiquetas y búsqueda",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "workflow"
        },
        {
          "type": "heading",
          "text": "Organizar información: carpetas, etiquetas y búsqueda"
        },
        {
          "type": "paragraph",
          "text": "Sistemas de organización digital que ahorran horas de búsqueda. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 13",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Organizar información: carpetas, etiquetas y búsqueda].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l13-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l13-q2",
          "question": "¿A qué módulo pertenece \"Organizar información: carpetas, etiquetas y búsqueda\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Automatización",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 4: Automatización."
        },
        {
          "id": "ofi-l13-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l13-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l13-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l14",
      "lessonNumber": 14,
      "moduleNumber": 4,
      "moduleTitle": "Automatización",
      "title": "Crear plantillas reutilizables con IA",
      "durationMinutes": 60,
      "objectives": [
        "Dominar crear plantillas reutilizables con ia",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "workflow"
        },
        {
          "type": "heading",
          "text": "Crear plantillas reutilizables con IA"
        },
        {
          "type": "paragraph",
          "text": "Plantillas de emails, informes y documentos que usas cada semana. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 14",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Crear plantillas reutilizables con IA].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l14-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l14-q2",
          "question": "¿A qué módulo pertenece \"Crear plantillas reutilizables con IA\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Automatización",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 4: Automatización."
        },
        {
          "id": "ofi-l14-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l14-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l14-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l15",
      "lessonNumber": 15,
      "moduleNumber": 4,
      "moduleTitle": "Automatización",
      "title": "Integrar IA con calendario y agenda",
      "durationMinutes": 60,
      "objectives": [
        "Dominar integrar ia con calendario y agenda",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "calendar"
        },
        {
          "type": "heading",
          "text": "Integrar IA con calendario y agenda"
        },
        {
          "type": "paragraph",
          "text": "Gestiona reuniones, recordatorios y seguimientos con asistencia de IA. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 15",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Integrar IA con calendario y agenda].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l15-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l15-q2",
          "question": "¿A qué módulo pertenece \"Integrar IA con calendario y agenda\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Automatización",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 4: Automatización."
        },
        {
          "id": "ofi-l15-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l15-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l15-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l16",
      "lessonNumber": 16,
      "moduleNumber": 5,
      "moduleTitle": "Productividad Avanzada",
      "title": "Atender clientes internos y externos con IA",
      "durationMinutes": 60,
      "objectives": [
        "Dominar atender clientes internos y externos con ia",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "communication"
        },
        {
          "type": "heading",
          "text": "Atender clientes internos y externos con IA"
        },
        {
          "type": "paragraph",
          "text": "Respuestas rápidas, FAQ y atención profesional asistida. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 16",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Atender clientes internos y externos con IA].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l16-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l16-q2",
          "question": "¿A qué módulo pertenece \"Atender clientes internos y externos con IA\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Productividad Avanzada",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 5: Productividad Avanzada."
        },
        {
          "id": "ofi-l16-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l16-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l16-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l17",
      "lessonNumber": 17,
      "moduleNumber": 5,
      "moduleTitle": "Productividad Avanzada",
      "title": "Reportes ejecutivos y dashboards narrativos",
      "durationMinutes": 60,
      "objectives": [
        "Dominar reportes ejecutivos y dashboards narrativos",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "office-docs"
        },
        {
          "type": "heading",
          "text": "Reportes ejecutivos y dashboards narrativos"
        },
        {
          "type": "paragraph",
          "text": "Convierte datos en narrativas claras para jefes y directivos. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 17",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Reportes ejecutivos y dashboards narrativos].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l17-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l17-q2",
          "question": "¿A qué módulo pertenece \"Reportes ejecutivos y dashboards narrativos\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Productividad Avanzada",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 5: Productividad Avanzada."
        },
        {
          "id": "ofi-l17-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l17-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l17-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    },
    {
      "id": "ofi-l18",
      "lessonNumber": 18,
      "moduleNumber": 5,
      "moduleTitle": "Productividad Avanzada",
      "title": "Tu flujo de trabajo IA optimizado de 8 horas",
      "durationMinutes": 60,
      "objectives": [
        "Dominar tu flujo de trabajo ia optimizado de 8 horas",
        "Aplicar en una tarea real de tu trabajo",
        "Evaluar si la respuesta de la IA es correcta y completa"
      ],
      "content": [
        {
          "type": "illustration",
          "key": "workflow"
        },
        {
          "type": "heading",
          "text": "Tu flujo de trabajo IA optimizado de 8 horas"
        },
        {
          "type": "paragraph",
          "text": "Diseña tu día ideal: qué tareas delegar a la IA y cuándo. Lección de 60 minutos: 25 min teoría, 25 min práctica, 10 min quiz."
        },
        {
          "type": "heading",
          "text": "Conceptos clave"
        },
        {
          "type": "paragraph",
          "text": "En el trabajo de oficina, la IA es tu asistente — no tu jefe. Tú verificas, editas y firmas todo lo que sale. La IA propone, tú dispones."
        },
        {
          "type": "heading",
          "text": "Cómo evaluar una respuesta de IA"
        },
        {
          "type": "list",
          "items": [
            "¿Es factualmente correcta? Verifica datos y cifras",
            "¿Tiene el tono adecuado para tu empresa?",
            "¿Está completa o falta algo que debiste pedir?",
            "¿Contiene información sensible que debes quitar?",
            "¿Necesita personalización antes de enviar?"
          ],
          "title": "Checklist de 5 puntos"
        },
        {
          "type": "prompt",
          "title": "Ejercicio — Lección 18",
          "text": "Rol: Asistente administrativo experto.\nContexto: Trabajo en [tu empresa/departamento]. Mi tarea diaria incluye [describe].\nTarea: Ayúdame con [aplica lo de esta lección: Tu flujo de trabajo IA optimizado de 8 horas].\nFormato: Resultado listo para usar, con secciones claras."
        },
        {
          "type": "tip",
          "text": "Siempre revisa la respuesta de la IA antes de enviarla. Tu nombre va en el email, no el de la IA."
        },
        {
          "type": "list",
          "items": [
            "Practica con un documento real de tu trabajo (anonimizado)",
            "Guarda los prompts que te funcionaron",
            "Comparte mejores prácticas con tu equipo"
          ],
          "title": "Antes del quiz"
        }
      ],
      "quiz": [
        {
          "id": "ofi-l18-q1",
          "question": "¿Cuánto dura cada lección?",
          "options": [
            "15 min",
            "60 min",
            "3 horas",
            "1 semana"
          ],
          "correctIndex": 1,
          "explanation": "18 lecciones × 60 min = 18 horas de formación."
        },
        {
          "id": "ofi-l18-q2",
          "question": "¿A qué módulo pertenece \"Tu flujo de trabajo IA optimizado de 8 horas\"?",
          "options": [
            "Fundamentos IA en la Oficina",
            "Documentos y Archivos",
            "Productividad Avanzada",
            "Productividad Avanzada"
          ],
          "correctIndex": 2,
          "explanation": "Módulo 5: Productividad Avanzada."
        },
        {
          "id": "ofi-l18-q3",
          "question": "¿Quién es responsable del contenido final?",
          "options": [
            "La IA",
            "Tú — verificas y firmas",
            "El proveedor de IA",
            "Nadie"
          ],
          "correctIndex": 1,
          "explanation": "Siempre revisas antes de enviar."
        },
        {
          "id": "ofi-l18-q4",
          "question": "¿Qué estructura usar para pedir a la IA?",
          "options": [
            "Sin estructura",
            "RCTF: Rol, Contexto, Tarea, Formato",
            "Solo emojis",
            "Una palabra"
          ],
          "correctIndex": 1,
          "explanation": "RCTF produce resultados profesionales consistentes."
        },
        {
          "id": "ofi-l18-q5",
          "question": "¿Qué hacer si la respuesta de la IA está incompleta?",
          "options": [
            "Enviarla así",
            "Iterar el prompt pidiendo lo que falta",
            "Cambiar de trabajo",
            "Ignorar"
          ],
          "correctIndex": 1,
          "explanation": "Iterar es parte normal del flujo de trabajo con IA."
        }
      ]
    }
  ],
  "finalExam": [
    {
      "id": "ofi-final-q1",
      "question": "¿Cuántas horas de formación tiene el curso?",
      "options": [
        "5",
        "10",
        "18",
        "36"
      ],
      "correctIndex": 2,
      "explanation": "18 lecciones × 60 min = 18 horas."
    },
    {
      "id": "ofi-final-q2",
      "question": "¿Qué significa RCTF?",
      "options": [
        "Rol, Contexto, Tarea, Formato",
        "Red, Copy, Text, File",
        "Random, Creative, Fast, Test",
        "Real, Clear, True, Final"
      ],
      "correctIndex": 0,
      "explanation": "RCTF estructura prompts profesionales."
    },
    {
      "id": "ofi-final-q3",
      "question": "¿Qué dato NUNCA compartir con IA pública?",
      "options": [
        "Plantillas genéricas",
        "Salarios y datos personales de empleados",
        "Preguntas sobre Excel",
        "Formato de email"
      ],
      "correctIndex": 1,
      "explanation": "Datos personales y confidenciales están prohibidos."
    },
    {
      "id": "ofi-final-q4",
      "question": "¿Quién verifica el contenido antes de enviar?",
      "options": [
        "La IA automáticamente",
        "Tú",
        "El proveedor de IA",
        "Nadie"
      ],
      "correctIndex": 1,
      "explanation": "Tú eres responsable del contenido final."
    },
    {
      "id": "ofi-final-q5",
      "question": "Para resumir un informe largo, lo mejor es pedir:",
      "options": [
        "\"Resume esto\"",
        "Rol + contexto + longitud máxima + secciones específicas",
        "Solo el título",
        "Que lo escriba en inglés"
      ],
      "correctIndex": 1,
      "explanation": "La especificidad produce mejores resúmenes."
    },
    {
      "id": "ofi-final-q6",
      "question": "¿Para qué sirve anonimizar documentos?",
      "options": [
        "Hacerlos más largos",
        "Proteger datos sensibles antes de usar IA",
        "Cambiar el idioma",
        "Agregar imágenes"
      ],
      "correctIndex": 1,
      "explanation": "Anonimizar protege información confidencial."
    },
    {
      "id": "ofi-final-q7",
      "question": "Herramienta para hojas de cálculo:",
      "options": [
        "Excel / Google Sheets",
        "Instagram",
        "TikTok",
        "Spotify"
      ],
      "correctIndex": 0,
      "explanation": "Excel y Sheets son herramientas de oficina estándar."
    },
    {
      "id": "ofi-final-q8",
      "question": "Una acta de reunión debe incluir:",
      "options": [
        "Solo chismes",
        "Asistentes, acuerdos, responsables y fechas",
        "Solo la fecha",
        "Nada"
      ],
      "correctIndex": 1,
      "explanation": "Las actas documentan acuerdos formales."
    },
    {
      "id": "ofi-final-q9",
      "question": "¿Cómo evaluar respuesta de IA?",
      "options": [
        "Enviar sin leer",
        "Checklist: correcta, tono, completa, sin datos sensibles",
        "Solo verificar ortografía",
        "Copiar a todos"
      ],
      "correctIndex": 1,
      "explanation": "El checklist de 5 puntos asegura calidad."
    },
    {
      "id": "ofi-final-q10",
      "question": "Para comparar versiones de documentos:",
      "options": [
        "Leer ambas línea por línea manualmente",
        "Pedir a la IA que identifique diferencias específicas",
        "Ignorar diferencias",
        "Solo comparar títulos"
      ],
      "correctIndex": 1,
      "explanation": "La IA acelera la comparación de cambios."
    },
    {
      "id": "ofi-final-q11",
      "question": "Tono de email a un jefe:",
      "options": [
        "Emojis y slang",
        "Formal y respetuoso",
        "Sin saludo",
        "Solo mayúsculas"
      ],
      "correctIndex": 1,
      "explanation": "El tono debe adaptarse al destinatario."
    },
    {
      "id": "ofi-final-q12",
      "question": "Plantillas reutilizables sirven para:",
      "options": [
        "Ahorrar tiempo en tareas repetitivas",
        "Hacer el trabajo más lento",
        "Evitar la IA",
        "Solo decorar"
      ],
      "correctIndex": 0,
      "explanation": "Las plantillas estandarizan y aceleran."
    },
    {
      "id": "ofi-final-q13",
      "question": "¿Qué es un resumen ejecutivo?",
      "options": [
        "Un meme",
        "Síntesis breve con hallazgos y recomendaciones para directivos",
        "Una lista de compras",
        "Un video"
      ],
      "correctIndex": 1,
      "explanation": "Resúmenes ejecutivos condensan información clave."
    },
    {
      "id": "ofi-final-q14",
      "question": "Integrar IA con calendario ayuda a:",
      "options": [
        "Gestionar reuniones y seguimientos",
        "Jugar videojuegos",
        "Editar fotos",
        "Crear música"
      ],
      "correctIndex": 0,
      "explanation": "La agenda es central en trabajo de oficina."
    },
    {
      "id": "ofi-final-q15",
      "question": "Atención al cliente con IA:",
      "options": [
        "Reemplazar todo contacto humano",
        "Asistir con borradores de respuesta que tú revisas",
        "Ignorar quejas",
        "Responder sin verificar"
      ],
      "correctIndex": 1,
      "explanation": "La IA asiste; tú personalizas y envías."
    },
    {
      "id": "ofi-final-q16",
      "question": "Reporte ejecutivo convierte:",
      "options": [
        "Datos en narrativa clara para decisiones",
        "Emails en spam",
        "PDFs en videos",
        "Tablas en imágenes"
      ],
      "correctIndex": 0,
      "explanation": "Los directivos necesitan narrativas, no solo datos."
    },
    {
      "id": "ofi-final-q17",
      "question": "Flujo de trabajo optimizado significa:",
      "options": [
        "Usar IA para tareas repetitivas y enfocarte en lo estratégico",
        "Delegar todo sin revisar",
        "Evitar tecnología",
        "Trabajar más horas"
      ],
      "correctIndex": 0,
      "explanation": "La IA libera tiempo para trabajo de mayor valor."
    },
    {
      "id": "ofi-final-q18",
      "question": "Si la IA da información incorrecta:",
      "options": [
        "Publicarla igual",
        "Verificar, corregir e iterar el prompt",
        "Despedirte",
        "Denunciar a la IA"
      ],
      "correctIndex": 1,
      "explanation": "Siempre verifica datos críticos."
    },
    {
      "id": "ofi-final-q19",
      "question": "Puntaje mínimo para aprobar:",
      "options": [
        "50%",
        "70%",
        "95%",
        "100%"
      ],
      "correctIndex": 1,
      "explanation": "70% en quizzes y examen final."
    },
    {
      "id": "ofi-final-q20",
      "question": "La IA en la oficina es:",
      "options": [
        "Un reemplazo del empleado",
        "Un asistente que propone y tú dispones",
        "Solo para programadores",
        "Prohibida siempre"
      ],
      "correctIndex": 1,
      "explanation": "La IA asiste; el profesional decide y verifica."
    }
  ],
  "passingScore": 70
} as Course;
