window.PLAN_DATA = window.PLAN_DATA || {};
window.PLAN_DATA.etapa1 = {
  numero: 1,
  titulo: "Base digital y lógica",
  diasTotales: 40,
  rangoDias: "Día 1 al Día 40",
  tiempoReferencia: "Meses 1 a 2 · Año 1",
  meta: "Construir el cimiento técnico y mental antes de tocar herramientas profesionales: ordenar datos reales, pensar en sistemas paso a paso y dirigir a la IA con precisión.",
  hitoEconomico: "Te convierte en un perfil capaz de auditar procesos desordenados en negocios pequeños y entregar tableros operativos limpios que ahorran horas semanales.",
  estrategiaFinanciera: {
    inversionOptima: "$0 a $20 USD/mes. El único gasto con alto retorno en esta etapa es una suscripción de IA de frontera (ChatGPT Plus, Claude Pro o Google AI Pro) para acelerar tu aprendizaje, corregir lógica y generar fórmulas/estructuras sin trabarte.",
    alternativaSinGasto: "$0 USD. Google Sheets, Draw.io/Excalidraw y los niveles gratuitos de modelos de IA cubren el 100% de los ejercicios si gestionas bien tus límites diarios de mensajes.",
    retornoYAutofinanciacion: "En esta etapa todavía priorizas construir criterio. Al cerrarla y entrar a la Etapa 2 (Día 41–120), tu primer servicio de ordenamiento + automatización básica ($150–$300 USD) cubre más de un año entero de herramientas."
  },
  bloques: [
    {
      id: "e1-b1",
      rangoDias: "Días 1 al 10",
      diasDuracion: 10,
      titulo: "Arquitectura de datos en hojas de cálculo y limpieza operativa",
      objetivoComercial: "El 80% de las pymes operan sobre hojas de cálculo caóticas con ventas, clientes e inventario mezclados. Saber estructurarlas como una base de datos limpia es el primer paso obligatorio antes de automatizar cualquier negocio.",
      herramientaGanadora: {
        nombre: "Google Sheets (nube) + Excel (estándar corporativo)",
        costoAproximado: "Gratis (estándar del sector en Google Sheets)",
        porQueGana: "Google Sheets se conecta de forma nativa con Make, n8n, APIs y agentes de IA en segundos; dominar su lógica te transfiere casi al 100% a Excel corporativo."
      },
      decisionInversion: {
        veredictoROI: "Innecesario pagar (lo gratis ya es el estándar)",
        opcionOptima: "No pagues licencias de Microsoft 365 todavía. Usa Google Sheets gratis en la nube, ya que es exactamente la base que usan la mayoría de automatizaciones para pymes.",
        planBGratuito: "Google Sheets con cuenta personal de Google (100% funcional, sin limitaciones relevantes para esta etapa)."
      },
      tuRolDirector: [
        "Definir la estructura correcta de una tabla (una fila = un registro, una columna = un atributo, cero celdas combinadas).",
        "Detectar errores de lógica de negocio (duplicados, fechas inconsistentes, márgenes mal calculados).",
        "Diseñar qué indicadores realmente le importan al dueño del negocio para tomar decisiones."
      ],
      delegadoAIA: [
        "Escribir fórmulas complejas (QUERY, XLOOKUP/BUSCARX, ARRAYFORMULA, REGEX) a partir de tu especificación clara.",
        "Generar datasets ficticios realistas de 200+ filas para practicar limpieza y tableros.",
        "Explicar y depurar mensajes de error (#N/A, #REF!, #VALUE!) cuando una fórmula falle."
      ],
      temasClave: [
        { id: "e1-b1-t1", texto: "Reglas de tablas limpias (datos crudos separados de reportes, encabezados únicos, formatos estándar de fecha y moneda)" },
        { id: "e1-b1-t2", texto: "Limpieza real: eliminar duplicados, dividir texto, normalizar mayúsculas/espacios y validar listas desplegables" },
        { id: "e1-b1-t3", texto: "Lógica condicional y cruces de tablas: SI/IFS, SUMAR.SI.CONJUNTO, CONTAR.SI.CONJUNTO y BUSCARX (XLOOKUP)" },
        { id: "e1-b1-t4", texto: "Tablas dinámicas y resumen ejecutivo con KPIs de ingresos, costos, margen y clientes activos" }
      ],
      proyectoPractico: {
        titulo: "Sistema de Control Comercial y Flujo de Caja para una Pyme",
        descripcion: "Construir un libro en Google Sheets con 3 pestañas separadas (Clientes, Ventas_Crudas, Dashboard_Ejecutivo) capaz de recibir nuevos registros y actualizar automáticamente ingresos, ticket promedio, productos más rentables y alertas de clientes sin compra reciente.",
        entregable: "Enlace compartible de Google Sheets con datos de prueba (mínimo 100 registros) y dashboard operativo sin errores."
      },
      criterioDominio: "Te entregan un archivo desordenado con 150 ventas repetidas, fechas rotas y precios con texto mezclado, y logras dejarlo limpio con un tablero de resumen funcional en menos de 45 minutos dirigiendo fórmulas con IA.",
      promptEjecucion: "Actúa como consultor senior de operaciones y analista de datos. Estoy cursando el Bloque 1 (Días 1 al 10) de mi plan de 600 días: Arquitectura de datos en Google Sheets.\n1. Genera un dataset CSV realista de 60 ventas de una tienda de servicios digitales con errores intencionales (duplicados, espacios extra, fechas mezcladas y estados mal escritos) para que yo lo limpie.\n2. Guíame paso a paso con ejercicios prácticos para separar datos crudos de reportes, usar BUSCARX/XLOOKUP, SUMAR.SI.CONJUNTO y tablas dinámicas.\n3. No resuelvas todo por mí de golpe: dame un reto a la vez y audita mi criterio como si fueras un cliente exigente."
    },
    {
      id: "e1-b2",
      rangoDias: "Días 11 al 20",
      diasDuracion: 10,
      titulo: "Pensamiento sistémico, diagramas de flujo y dirección de IA",
      objetivoComercial: "Antes de pagar herramientas o escribir código, un negocio paga por claridad: mapear dónde se pierde tiempo y dinero en un proceso (ventas, soporte o cobros) y diseñar cómo delegar la parte repetitiva a una IA controlada.",
      herramientaGanadora: {
        nombre: "IA de frontera (ChatGPT Plus / Claude Pro / Google AI Pro) + Excalidraw",
        costoAproximado: "$20/mes (IA de pago) · Excalidraw Gratis",
        porQueGana: "Los modelos de pago ofrecen mayor ventana de contexto, mejor razonamiento en flujos complejos y cero cortes por límite cuando iteras arquitecturas y prompts profesionales."
      },
      decisionInversion: {
        veredictoROI: "Alto ROI (muy recomendable invertir)",
        opcionOptima: "Pagar 1 sola suscripción de IA de frontera ($20/mes) te ahorra horas de ensayo y error cada semana y te entrena exactamente en el nivel de herramienta que usarás con clientes.",
        planBGratuito: "Usar los planes gratuitos de Gemini, ChatGPT y Claude rotando entre ellos cuando alcances límites, combinado con Excalidraw (100% gratis) para diagramas."
      },
      tuRolDirector: [
        "Descomponer cualquier proceso de negocio en: Disparador (Trigger) → Condiciones (Reglas) → Acciones → Excepciones (qué pasa si falla).",
        "Redactar instrucciones (prompts) con rol, contexto, formato de salida estricto y criterios de rechazo.",
        "Auditar respuestas de la IA para detectar alucinaciones, suposiciones falsas o lógica incompleta."
      ],
      delegadoAIA: [
        "Redactar borradores de procedimientos estándar (SOPs) a partir de tus diagramas.",
        "Proponer casos borde (edge cases) que podrían romper un flujo de atención o ventas.",
        "Convertir notas desordenadas de un cliente en tablas de requisitos estructurados."
      ],
      temasClave: [
        { id: "e1-b2-t1", texto: "Anatomía de un proceso automatizable: entradas, transformaciones, decisiones SI/NO, salidas y manejo de errores" },
        { id: "e1-b2-t2", texto: "Mapeo visual de flujos reales en Excalidraw (captación de lead → calificación → seguimiento → cierre)" },
        { id: "e1-b2-t3", texto: "Ingeniería de prompts profesional: estructura modular, ejemplos (few-shot) y salidas en formato estructurado (JSON/tablas)" },
        { id: "e1-b2-t4", texto: "Auditoría de calidad: cómo crear checklists para verificar que una IA o un colaborador cumplió al 100%" }
      ],
      proyectoPractico: {
        titulo: "Blueprint de Automatización y Kit de Prompts para Atención y Ventas",
        descripcion: "Elegir un negocio real o cercano (clínica, inmobiliaria, agencia o ecommerce), mapear su flujo actual desde que escribe un cliente hasta que paga, identificar 3 cuellos de botella y diseñar el diagrama optimizado junto con 3 prompts de producción listos para operar.",
        entregable: "Diagrama visual exportado en PNG/PDF (Excalidraw) + documento con los 3 prompts auditados y casos de error cubiertos."
      },
      criterioDominio: "Puedes tomar un proceso confuso descrito en 5 líneas por un dueño de negocio y devolver en 30 minutos un diagrama claro (Disparador → Reglas → Salidas → Errores) más un prompt estructurado que entregue siempre el mismo formato de salida sin desviarse.",
      promptEjecucion: "Actúa como arquitecto de automatización de procesos de negocio. Estoy en el Bloque 2 (Días 11 al 20) de mi plan de 600 días: Pensamiento sistémico y dirección de IA.\n1. Preséntame el caso caótico de una pyme real (por ejemplo, una clínica dental o inmobiliaria que pierde clientes por WhatsApp).\n2. Pídeme que identifique el Disparador, las Reglas de decisión, las Acciones y al menos 3 posibles fallos antes de tocar cualquier software.\n3. Evalúa mi diagrama lógico con dureza constructiva y luego rétame a escribir un prompt profesional que devuelva la calificación del cliente en formato JSON estricto."
    }
  ],
  proyectoIntegrador: {
    titulo: "Diagnóstico Operativo y Tablero Maestro de una Pyme Real",
    descripcion: "Integra todos los bloques de la Etapa 1: auditas un negocio pequeño, limpias su información histórica en Google Sheets, creas un tablero de decisiones ejecutivas y entregas el mapa visual de los procesos que se automatizarán en la Etapa 2.",
    valorComercial: "Es tu primera pieza de portafolio presentable a dueños de negocio: demuestra que entiendes dinero, operaciones y orden antes de venderles tecnología.",
    entregables: [
      "Libro maestro en Google Sheets con datos crudos limpios y dashboard ejecutivo",
      "Diagrama visual de flujo actual vs. flujo automatizado propuesto",
      "Documento de diagnóstico con cálculo estimado de horas y dinero ahorrados al mes"
    ]
  }
};