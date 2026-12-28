window.PLAN_DATA = window.PLAN_DATA || {};
window.PLAN_DATA.etapa1 = {
  numero: 1,
  titulo: "Base digital y lógica",
  diasTotales: 40,
  rangoDias: "Día 1 al Día 40",
  tiempoReferencia: "Meses 1 a 2 · Año 1",
  meta: "Construir el cimiento técnico y mental operando herramientas profesionales reales desde el día 1: terminal Unix, lógica de sistemas, contratos JSON Schema, APIs reales, Git/GitHub, higiene de seguridad y debugging metódico sin dependencia ciega de la IA.",
  hitoEconomico: "Capacidad real de diagnóstico técnico y preventa (Technical Discovery & API Feasibility): podrás mapear procesos de un negocio, validar si sus herramientas tienen APIs conectables, diseñar contratos de datos y entregar una arquitectura ejecutable documentada. Esta capacidad es la llave exacta que te permitirá empezar a cobrar tus primeros servicios de automatización durante la Etapa 2.",
  estrategiaFinanciera: {
    inversionOptima: "$20 USD totales en los 40 días: $0 USD del Día 1 al Día 33 (todo el stack base es gratuito y estándar de industria) y activación de Claude Pro (~$20 USD/mes) recién en el Día 34 (Bloque 5) para auditar tu Proyecto Integrador, simular la defensa de CTO y cubrir las primeras 3 semanas de la Etapa 2 sin cortes. No gastes en cursos grabados, Postman Pro, servidores ni autocompletado de IA en esta etapa.",
    alternativaSinGasto: "$0 USD durante toda la etapa usando Claude Free para las auditorías más críticas alternado con Gemini Free o ChatGPT Free cuando alcances el límite diario de mensajes, más todo el stack profesional gratuito (VS Code, WSL2/Bash, jq, Excalidraw, Postman Free o Bruno, Chrome/Edge DevTools, Git/GitHub, Notion API Free y GitHub Pages).",
    retornoYAutofinanciacion: "La Etapa 1 es fase de siembra con retorno diferido. El plan comienza a autofinanciarse en la Etapa 2 (entre los Días 70 y 110, Meses 3 a 4): un solo servicio de Technical Discovery o automatización/integración de APIs para una PyME o profesional independiente ($300 a $700 USD) paga más de un año entero de suscripción de IA y un dominio propio."
  },
  bloques: [
    {
      id: "e1-b1",
      rangoDias: "Días 1 al 8",
      diasDuracion: 8,
      titulo: "Entorno de Ingeniería, Terminal Unix y jq",
      objetivoComercial: "Toda infraestructura moderna —servidores en la nube, contenedores, automatizaciones autohospedadas y pipelines de datos— corre sobre Linux y se controla por terminal. Los Hiring Managers descartan en minutos a candidatos que dependen del ratón o se paralizan ante un error en consola. Dominar tu estación profesional (VS Code + Bash/Linux + inspección rápida de logs y JSON con jq) elimina fricción operativa en todas las etapas siguientes y te da capacidad real para diagnosticar fallos de entorno, permisos, rutas y red en proyectos de empresa.",
      herramientaGanadora: {
        nombre: "VS Code + Bash (WSL2 Ubuntu en Windows / Terminal nativa en macOS y Linux) + jq",
        costoAproximado: "$0 USD",
        porQueGana: "Es la estación de trabajo estándar en equipos de ingeniería remota; replica el entorno Linux de servidores reales desde el día 1 y jq te permite inspeccionar respuestas JSON de producción directo en consola."
      },
      decisionInversion: {
        veredictoROI: "Innecesario pagar (lo gratis ya es el estándar)",
        opcionOptima: "$0 USD. No pagues IDEs, servidores ni cursos de terminal; tampoco actives autocompletado de IA (como Copilot) en esta etapa porque atrofia tu memoria operativa en consola.",
        planBGratuito: "Es exactamente el mismo stack ($0 USD). Si tu PC tiene poca RAM para WSL2, usa GitHub Codespaces (60 horas gratis al mes de Linux real en navegador)."
      },
      tuRolDirector: [
        "Dominar la jerarquía de archivos Unix (/, ~, ., ..) y distinguir sin dudar rutas absolutas frente a relativas para eliminar el clásico \"en mi computadora sí funcionaba\".",
        "Comprender cómo funciona PATH y diagnosticar fallos command not found y códigos de salida ($?: 0 éxito vs. distinto de 0 error).",
        "Interpretar permisos Unix (rwx, propietario/grupo/otros) y resolver Permission denied aplicando privilegios mínimos en lugar de abrir permisos inseguros (777).",
        "Separar configuración y secretos mediante variables de entorno (.env vs. export) diferenciando stdout (salida estándar) de stderr (flujo de error).",
        "Auditar logs extensos y archivos JSON grandes desde terminal (grep, tuberías y jq) sin depender de abrir archivos pesados en Excel o editores gráficos."
      ],
      delegadoAIA: [
        "Traducir combinaciones poco frecuentes de banderas (flags) de comandos Unix complejos (find, tar, filtros avanzados de jq) cuando necesites una consulta puntual.",
        "Generar datasets y archivos de log realistas de cientos de líneas con errores simulados (TIMEOUT, 502, 401) para practicar filtrado y diagnóstico.",
        "Redactar plantillas limpias de documentación SETUP.md a partir de la lista exacta de comandos que tú ya verificaste en tu máquina.",
        "Explicar códigos de salida (exit codes) específicos de herramientas de Linux cuando aparezcan en entornos nuevos."
      ],
      temasClave: [
        {
          id: "e1-b1-t1",
          texto: "Día 1: Configurar estación profesional: instalar VS Code (ajustes limpios sin extensiones basura ni autocompletado IA) y WSL2 Ubuntu en Windows (o Bash/Zsh en macOS/Linux) verificando versión y terminal integrada."
        },
        {
          id: "e1-b1-t2",
          texto: "Día 2: Navegar el sistema de archivos Unix sin ratón (pwd, ls -la, cd, rutas absolutas vs. relativas, archivos ocultos con punto y manejo correcto de espacios entrecomillados)."
        },
        {
          id: "e1-b1-t3",
          texto: "Día 3: Gestionar estructuras de proyecto completas desde consola (mkdir -p, touch, cp -r, mv, rm seguro y creación de enlaces/respaldos limpios)."
        },
        {
          id: "e1-b1-t4",
          texto: "Día 4: Inspeccionar archivos pesados y logs de servidor en vivo sin colapsar el editor (cat, head, tail -n, tail -f, less, wc -l)."
        },
        {
          id: "e1-b1-t5",
          texto: "Día 5: Rastrear evidencia técnica con find y grep -i -n -r, aislando incidentes críticos (ERROR, FATAL, 401, 500) en múltiples carpetas de logs."
        },
        {
          id: "e1-b1-t6",
          texto: "Día 6: Encadenar comandos con tuberías (pipes) y redirección segura de flujos (stdout vs. stderr), generando reportes filtrados sin sobrescribir archivos originales por accidente."
        },
        {
          id: "e1-b1-t7",
          texto: "Día 7: Configurar variables de entorno (env, echo, export, plantilla .env.example), entender PATH, corregir permisos con chmod e inspeccionar códigos de salida (echo $?)."
        },
        {
          id: "e1-b1-t8",
          texto: "Día 8: Instalar y operar jq para leer y filtrar campos clave en archivos JSON grandes desde consola, más diagnóstico básico de conectividad y red en CLI (curl -I, verificación DNS y resolución de los 5 errores clásicos de terminal)."
        }
      ],
      proyectoPractico: {
        titulo: "Kit de Triaje de Incidentes y Auditoría de Logs de Producción en CLI",
        descripcion: "Simulas tu incorporación al equipo de soporte técnico/operaciones de un SaaS B2B. Recibes una carpeta desordenada con 15 archivos reales simulados (logs de servidor de 500 líneas con errores 502 y 401 escondidos, un volcado de eventos en JSON de 200 registros y archivos de configuración con permisos rotos). Debes organizar la arquitectura estándar de carpetas (/logs, /config, /reports, /archive) exclusivamente por terminal, extraer un reporte consolidado de incidentes con grep y tuberías, filtrar los IDs de clientes afectados del archivo JSON usando jq, corregir los permisos de un script bloqueado y entregar un manual reproducible SETUP.md en inglés técnico.",
        entregable: "Carpeta de proyecto estructurada con critical_errors_report.txt, affected_customers.json (extraído vía jq), .env.example limpio, cli_playbook.md con comandos verificados y SETUP.md en inglés técnico."
      },
      criterioDominio: "Completa un simulacro cronometrado de 20 minutos sin ratón ni IA: desde una carpeta vacía, crea una estructura de 3 niveles en un comando, filtra todas las líneas FATAL con su número de línea de un log de 300 líneas hacia un reporte, extrae con jq únicamente el campo email de los registros con \"status\": \"failed\" de un archivo JSON, repara un archivo con Permission denied sin usar permisos 777, comprueba su exit code y explica en voz alta la diferencia entre PATH, ruta relativa/absoluta y stdout/stderr.",
      promptEjecucion: `Actúa como un Staff Engineer y Hiring Manager exigente que me entrena en el Bloque 1: Entorno de Ingeniería, Terminal Unix (Bash/Linux en VS Code) y jq.

Mi objetivo es operar la línea de comandos con solvencia real de equipo remoto, sin depender del ratón ni copiar comandos a ciegas.

REGLAS ESTRICTAS DE NUESTRA SESIÓN:
1. No me entregues la solución directa. Plantea el escenario y espera a que yo escriba el comando exacto y explique qué hace cada parte.
2. Si cometo un error de ruta, sintaxis o permisos, muéstrame el mensaje de error realista de Ubuntu/Bash (stderr) y el exit code, obligándome a diagnosticar la causa raíz.
3. Incluye siempre al menos una trampa real de producción: archivos ocultos, espacios en nombres, permisos bloqueados, sobrescritura accidental o JSON anidado para filtrar con jq.
4. Usa terminología técnica en inglés operativo ("working directory", "exit code", "stderr", "permissions", "environment variables").
5. Cierra cada día con 2 preguntas rápidas tipo entrevista técnica sobre lo practicado.

CONTEXTO ACTUAL:
- Sistema operativo: [Windows WSL2 Ubuntu / macOS / Linux]
- Día actual (1 al 8): [ESCRIBE EL DÍA]
- ID y tema del día: [PEGA EL ID e1-b1-tX Y EL TEMA]

Valida primero mi entorno con 3 comandos de comprobación que yo deba ejecutar y reportarte, y luego lánzame el primer escenario práctico de empresa.`
    },
    {
      id: "e1-b2",
      rangoDias: "Días 9 al 16",
      diasDuracion: 8,
      titulo: "Lógica de Sistemas, Contratos JSON Schema, CSV y Regex",
      objetivoComercial: "La mayoría de las automatizaciones que se rompen en clientes y los bugs costosos en sistemas empresariales provienen de lógica mal diseñada y datos sin contrato: un campo null inesperado, clientes duplicados, fechas ambiguas o un CSV de ventas con codificación rota. Además, los flujos modernos con IA exigen JSON Schema para forzar salidas estructuradas confiables (Structured Outputs). Las empresas pagan bien por quien traduce reglas de negocio caóticas en diagramas a prueba de fallos y contratos de datos estrictos antes de construir.",
      herramientaGanadora: {
        nombre: "Excalidraw + VS Code (con validación JSON Schema)",
        costoAproximado: "$0 USD",
        porQueGana: "Excalidraw es la pizarra estándar en startups y entrevistas de System Design por su velocidad y claridad, y VS Code valida contratos JSON Schema en vivo sin licencias pagas."
      },
      decisionInversion: {
        veredictoROI: "Innecesario pagar (lo gratis ya es el estándar)",
        opcionOptima: "$0 USD. Excalidraw gratuito exporta archivos editables .excalidraw y PNG/SVG para repositorios, y los validadores en línea de JSON Schema y Regex (regex101.com) son gratuitos y estándar de industria.",
        planBGratuito: "Es el mismo stack ($0 USD). Añade la extensión gratuita Rainbow CSV en VS Code para auditar columnas en archivos tabulares grandes sin depender de Excel."
      },
      tuRolDirector: [
        "Descomponer procesos comerciales ambiguos en disparadores (triggers), entradas, reglas booleanas (AND/OR/NOT), ciclos (loops), estados del registro e idempotencia (que re-ejecutar un proceso no duplique cobros ni clientes).",
        "Anticipar y blindar casos borde (edge cases): campos null, arreglos vacíos, tipos numéricos engañosos (teléfonos, códigos postales e IDs con ceros deben ser string) y zonas horarias (estándar UTC / ISO 8601).",
        "Diseñar y auditar JSON Schemas reales (type, required, enum, format, additionalProperties) para garantizar que ni humanos ni modelos de IA inyecten datos corruptos en un sistema.",
        "Leer y depurar patrones básicos de Expresiones Regulares (Regex) para validar formatos críticos (correos, teléfonos E.164, SKUs o códigos de orden) sin depender de probar a ciegas.",
        "Decidir con criterio cuándo modelar información en formato tabular (CSV) vs. jerárquico (JSON) y detectar corrupciones reales de archivos CSV exportados por clientes (UTF-8, delimitadores ; vs. ,, comas internas)."
      ],
      delegadoAIA: [
        "Generar lotes de datos de prueba realistas (50 registros JSON o CSVs sucios con errores semánticos y de negocio) para someter tus contratos a pruebas de estrés.",
        "Redactar borradores iniciales de patrones Regex complejos que tú luego auditas y verificas caso por caso en regex101.com.",
        "Transformar muestras de datos ya aprobadas por ti entre CSV y JSON respetando estrictamente el JSON Schema que tú definiste.",
        "Proponer listas adicionales de escenarios extremos (edge cases) para contrastarlos contra tu diagrama de Excalidraw."
      ],
      temasClave: [
        {
          id: "e1-b2-t1",
          texto: "Día 9: Modelar procesos de negocio con pensamiento de sistemas: disparadores (triggers), entradas, transformaciones, máquinas de estado simples (received, validated, synced, failed) y salidas verificables."
        },
        {
          id: "e1-b2-t2",
          texto: "Día 10: Diseñar lógica booleana estricta (IF/ELSE, AND, OR, NOT) y manejo defensivo de casos borde (null, vacíos, montos inválidos, campos faltantes)."
        },
        {
          id: "e1-b2-t3",
          texto: "Día 11: Comprender procesamiento por lotes (loops y batches), aislamiento de fallos (que el registro #47 roto no detenga los otros 99) e idempotencia básica mediante claves únicas (evitar duplicados)."
        },
        {
          id: "e1-b2-t4",
          texto: "Día 12: Construir diagramas de arquitectura y flujo en Excalidraw con estándar profesional separando visualmente el camino feliz (happy path), validaciones y rutas de respaldo (fallback/alertas)."
        },
        {
          id: "e1-b2-t5",
          texto: "Día 13: Dominar anatomía rigurosa de JSON anidado, tipos primitivos y compuestos, convenciones de nombrado (snake_case vs. camelCase), fechas UTC en ISO 8601 y auditoría de errores semánticos."
        },
        {
          id: "e1-b2-t6",
          texto: "Día 14: Escribir y validar un JSON Schema real (type, required, properties, enum, minimum, additionalProperties) para validar payloads automáticamente antes de enviarlos a una API o recibir salidas de IA."
        },
        {
          id: "e1-b2-t7",
          texto: "Día 15: Dominar Regex operativo básico (anclas ^$, clases de caracteres, cuantificadores) en regex101.com para validar emails, teléfonos internacionales y códigos de factura dentro de reglas de negocio."
        },
        {
          id: "e1-b2-t8",
          texto: "Día 16: Auditar y sanear archivos CSV reales de clientes (codificación UTF-8 con tildes/eñes, delimitadores , vs. ;, comas internas entrecomilladas) y mapear su conversión exacta a un contrato JSON Schema documentado."
        }
      ],
      proyectoPractico: {
        titulo: "Arquitectura Lógica y Contrato JSON Schema para Ingesta de Leads B2B",
        descripcion: "Una consultora B2B pierde oportunidades de venta porque recibe prospectos desde dos canales incompatibles: un formulario web (JSON) y hojas de cálculo enviadas por vendedores (CSV con punto y coma, teléfonos sin código de país, correos mal escritos y clientes repetidos). Debes diseñar en Excalidraw la arquitectura completa de ingesta, validación, deduplicación idempotente y enrutamiento comercial (incluyendo manejo de registros rechazados) y entregar el contrato oficial validable por máquina (lead.schema.json) que gobernará la integración en producción.",
        entregable: "Carpeta /data-architecture con: (1) lead_workflow.excalidraw + lead_workflow.png; (2) contrato formal lead.schema.json con validaciones required, enum y pattern (Regex); (3) casos de prueba reales (lead_valid.json, lead_invalid_cases.json, sales_batch_dirty.csv y sales_batch_clean.csv); y (4) DATA_CONTRACT.md en inglés técnico."
      },
      criterioDominio: "Supera esta auditoría de arquitectura sin ayuda de IA (20 minutos): recibe un JSON de 50 líneas con sintaxis 100% válida (VS Code no marcará nada en rojo), pero que esconde 5 fallos semánticos/de negocio críticos (ej. teléfono guardado como número perdiendo ceros iniciales, fecha ambigua 03/04/26, monto como string \"1,200\", estado fuera del enum permitido y falta de clave de idempotencia). Debes detectar los 5 fallos, escribir las reglas en tu JSON Schema que los rechazarían automáticamente y dibujar en 10 minutos el flujo con manejo de errores e idempotencia para un sistema de reembolsos (montos mayores a $500 requieren aprobación manual; una orden ya reembolsada jamás puede procesarse dos veces).",
      promptEjecucion: `Actúa como un Senior Solutions Architect y entrevistador de System Design. Me entrenas en el Bloque 2: Lógica de Sistemas, Contratos JSON Schema, CSV y Regex operativo usando Excalidraw y VS Code.

Mi objetivo es construir criterio arquitectónico real para blindar sistemas contra datos sucios y auditar estructuras antes de automatizar o programar.

REGLAS ESTRICTAS DE NUESTRA SESIÓN:
1. Ataca mis diagramas y contratos como un cliente caótico o un QA implacable: inventa casos borde reales (nulos, duplicados, reintentos simultáneos, zonas horarias, CSV con punto y coma o UTF-8 roto) que rompan mi propuesta.
2. No corrijas mi JSON Schema ni mis Regex de inmediato; muéstrame un caso de entrada concreto que burle mi validación y pídeme que lo corrija.
3. Evita ejercicios triviales de "encontrar una coma faltante" (eso ya lo hace el editor); enfócate en errores semánticos, tipos de datos, idempotencia, ISO 8601 y diseño de contratos formales.
4. Exige nomenclatura profesional en inglés técnico y consistencia estricta en snake_case o camelCase.
5. Cierra cada día con 1 pregunta de diseño de sistemas tipo entrevista técnica donde deba justificar mis decisiones.

CONTEXTO ACTUAL:
- Día actual (9 al 16): [ESCRIBE EL DÍA]
- ID y tema del día: [PEGA EL ID e1-b2-tX Y EL TEMA]

Plantea un escenario desordenado de negocio real alineado con el tema de hoy y pídeme primero mi análisis de entradas, reglas, casos borde y estructura antes de darme feedback.`
    },
    {
      id: "e1-b3",
      rangoDias: "Días 17 al 26",
      diasDuracion: 10,
      titulo: "HTTP, APIs Reales, DevTools, OAuth 2.0 y Webhooks",
      objetivoComercial: "Este es el bloque de mayor retorno comercial de toda la Etapa 1. Las empresas modernas operan conectando CRMs, bases de datos SaaS, pasarelas de pago, correo y mensajería mediante APIs y Webhooks. Saber leer documentación oficial real en inglés, inspeccionar tráfico en vivo en el navegador, entender por qué falla un token OAuth 2.0, proteger un Webhook y ejecutar operaciones CRUD reales contra herramientas de negocio (como Notion y GitHub) es la base exacta que te permite cobrar servicios de automatización a medida desde la Etapa 2 y aprobar entrevistas técnicas de backend/integraciones.",
      herramientaGanadora: {
        nombre: "Postman (plan Free) + curl + Chrome/Edge DevTools (Network Tab)",
        costoAproximado: "$0 USD",
        porQueGana: "Postman sigue siendo el estándar pedido por nombre en ofertas laborales para probar y documentar APIs, mientras que curl y DevTools te dan independencia total en servidores y depuración de tráfico web real. Advertencia CTO: no pagues Postman Pro ni dependas de su nube; úsalo solo como cliente gratuito."
      },
      decisionInversion: {
        veredictoROI: "Innecesario pagar (lo gratis ya es el estándar)",
        opcionOptima: "$0 USD. Usa Postman Free junto con curl en terminal, Chrome/Edge DevTools y capas gratuitas reales de Notion API, GitHub REST API y Discord/Slack Webhooks.",
        planBGratuito: "Si te molesta la cuenta en la nube o los límites del runner de Postman Free, usa Bruno ($0 USD, open-source, 100% local y guarda colecciones limpias directo en Git); es la alternativa favorita de equipos técnicos exigentes."
      },
      tuRolDirector: [
        "Dominar el ciclo completo HTTP (Request/Response): URL, verbos (GET, POST, PUT, PATCH, DELETE), cabeceras críticas (Authorization, Content-Type, Accept, cabeceras propietarias como Notion-Version), cuerpo y códigos de estado.",
        "Inspeccionar peticiones reales en Browser DevTools (pestaña Network), exportarlas con Copy as cURL y entender qué es un bloqueo CORS y por qué ocurre en el navegador pero no en curl/servidores.",
        "Comprender y depurar autenticación real: API Keys, Bearer Tokens, Basic Auth y la arquitectura operativa de OAuth 2.0 (Client ID/Secret, Scopes, Access Token efímero vs. Refresh Token para renovar acceso sin romper automatizaciones).",
        "Distinguir con precisión errores de cliente (400, 401, 403, 404, 415, 422, 429) frente a errores de servidor (500, 502, 503) y diseñar estrategias de reintento (retry/backoff) ante 429 y 5xx.",
        "Diferenciar Polling vs. Webhooks y aplicar seguridad básica en Webhooks (entender por qué una URL pública de Webhook requiere un secreto compartido o verificación de firma HMAC para rechazar tráfico falso)."
      ],
      delegadoAIA: [
        "Traducir comandos curl extensos de una documentación oficial a su configuración equivalente en Postman/Bruno (o viceversa).",
        "Resumir rápidamente la viabilidad de una API de cliente (qué endpoints existen, qué tipo de autenticación exige y qué límites de tasa tiene) a partir de su documentación oficial para que tú verifiques el enlace real.",
        "Construir cuerpos JSON extensos de prueba (por ejemplo, el objeto de propiedades de una página de Notion) siguiendo exactamente el esquema oficial que tú le indiques.",
        "Explicar cabeceras HTTP poco comunes (caché, paginación por cursor, firmas criptográficas) que encuentres al inspeccionar respuestas reales."
      ],
      temasClave: [
        {
          id: "e1-b3-t1",
          texto: "Día 17: Desglosar anatomía HTTP real (HTTPS/TLS, host, endpoint, path params, query strings) e inspeccionar tráfico vivo en Chrome/Edge DevTools (pestaña Network) exportando peticiones con Copy as cURL y entendiendo errores CORS."
        },
        {
          id: "e1-b3-t2",
          texto: "Día 18: Ejecutar consultas GET reales con filtros, cabeceras y paginación contra la GitHub REST API en Postman y curl, leyendo encabezados de respuesta y límites (X-RateLimit-Remaining)."
        },
        {
          id: "e1-b3-t3",
          texto: "Día 19: Configurar autenticación segura (API Key, Bearer Token y Basic Auth) usando Variables de Entorno (Current Value vs. Initial Value en Postman o archivos locales en Bruno) sin exponer tokens al exportar."
        },
        {
          id: "e1-b3-t4",
          texto: "Día 20: Ejecutar operaciones reales POST y PATCH autenticadas contra GitHub Issues API (crear, comentar y cerrar un ticket operativo real mediante API), diferenciando PUT vs. PATCH y Content-Type: application/json."
        },
        {
          id: "e1-b3-t5",
          texto: "Día 21: Conectar con un SaaS B2B real: crear una integración gratuita en Notion API, configurar su Bearer Token y header obligatorio Notion-Version, y ejecutar POST (crear un registro de lead en una base de datos CRM real) y POST /query (consultar registros filtrados)."
        },
        {
          id: "e1-b3-t6",
          texto: "Día 22: Provocar y diagnosticar sistemáticamente el diccionario operativo de errores HTTP (200, 201, 204, 400, 401, 403, 404, 415, 422, 429, 5xx), separando con precisión 401 (identidad) de 403 (permisos/scopes)."
        },
        {
          id: "e1-b3-t7",
          texto: "Día 23: Entender la arquitectura operativa de OAuth 2.0 (flujo de autorización, Scopes, Access Token vs. Refresh Token, expiración y revocación) leyendo documentación real de Google/HubSpot/Slack para diagnosticar por qué se caen integraciones en producción."
        },
        {
          id: "e1-b3-t8",
          texto: "Día 24: Operar Webhooks en vivo (Push vs. Polling): inspeccionar payloads entrantes en Webhook.site, enviar alertas estructuradas ricas a un Webhook real de Discord o Slack y aplicar principios de seguridad de Webhooks (headers secretos y verificación de firmas HMAC)."
        },
        {
          id: "e1-b3-t9",
          texto: "Día 25: Replicar y depurar integraciones completas directo desde consola con curl avanzado (-X, -H, -d, -i, -v, -s, encadenado con jq) para diagnosticar fallas crudas tal como ocurrirían en un servidor sin interfaz gráfica."
        },
        {
          id: "e1-b3-t10",
          texto: "Día 26: Empaquetar una colección profesional de APIs en Postman/Bruno con carpetas por servicio, variables limpias sin secretos, ejemplos de respuesta exitosa/error y documentación técnica en inglés operativo."
        }
      ],
      proyectoPractico: {
        titulo: "Kit Ejecutable de Sincronización CRM (Notion API), Escalamiento (GitHub Issues API) y Alertas por Webhook",
        descripcion: "Una empresa de servicios necesita validar técnicamente si puede automatizar su flujo de prospectos sin pagar software costoso: cada nuevo lead debe registrarse en su base de datos CRM en Notion, los leads con prioridad crítica o fallo de datos deben abrir un ticket de seguimiento en GitHub Issues, y el equipo comercial debe recibir una alerta formateada al instante en Discord o Slack. Debes construir y demostrar la prueba funcional completa contra las 3 APIs reales (cero servidores falsos), usando variables de entorno seguras y dejando evidencia de diagnóstico de errores reales.",
        entregable: "Carpeta /api-integration-kit con: (1) colección exportada de Postman/Bruno apuntando a Notion API, GitHub Issues API y Webhook real; (2) plantilla de entorno sanitizada (env.example.json sin llaves); (3) archivo CURL_PLAYBOOK.md con comandos curl + jq verificados; y (4) API_DIAGNOSTICS.md en inglés técnico documentando las pruebas en vivo y el diagnóstico de 4 errores 4xx reales provocados y resueltos."
      },
      criterioDominio: "Completa una prueba de debugging en vivo de 15 minutos sin consultar a la IA: diagnostica y repara 4 peticiones rotas contra APIs reales leyendo únicamente cabeceras y cuerpo de respuesta: (1) un 401 por Bearer Token mal formateado, (2) un 400/422 por esquema inválido o falta de Notion-Version/Content-Type, (3) un 403 por falta de scope/permiso en un recurso, y (4) un 404 por ID o endpoint incorrecto — ejecutando las 4 reparadas tanto en Postman/Bruno como en curl. Además responde sin notas: ¿cómo funciona el ciclo Access Token + Refresh Token en OAuth 2.0, por qué aparece un error CORS en el navegador pero no en curl, y cómo evitas que un atacante envíe datos falsos a tu Webhook público?",
      promptEjecucion: `Actúa como un Senior Backend Engineer y Arquitecto de Integraciones que me entrena en el Bloque 3: HTTP, APIs Reales (GitHub API, Notion API), Browser DevTools, OAuth 2.0 y Webhooks usando Postman/Bruno y curl.

Mi objetivo es dominar integraciones reales con SaaS de negocio para facturar servicios en la Etapa 2 y aprobar entrevistas técnicas.

REGLAS ESTRICTAS DE NUESTRA SESIÓN:
1. PROHIBIDO usar APIs de juguete (como clima o países) si podemos usar APIs reales de negocio (GitHub REST API, Notion API, Discord/Slack Webhooks y tráfico real en DevTools).
2. No me des el comando curl ni los headers armados. Dame el objetivo operativo y qué parte de la documentación oficial debo revisar; espera a que yo proponga el verbo HTTP, URL, headers y payload JSON.
3. Ante cualquier error HTTP (400, 401, 403, 404, 415, 422, 429), pídeme pegar el status code, headers y body (sanitizando tokens) y guíame con preguntas para que yo identifique la causa raíz.
4. Audita mi seguridad sin piedad: si llego a pegar un token real, un webhook real o un dato privado de prueba en texto plano, detén el ejercicio y exígeme sanitizarlo.
5. Cierra cada día con 2 preguntas de entrevista técnica sobre HTTP, OAuth 2.0, CORS, REST o seguridad de Webhooks.

CONTEXTO ACTUAL:
- Día actual (17 al 26): [ESCRIBE EL DÍA]
- ID y tema del día: [PEGA EL ID e1-b3-tX Y EL TEMA]

Lánzame el escenario operativo de hoy y el primer reto práctico para ejecutar contra una API real o en DevTools.`
    },
    {
      id: "e1-b4",
      rangoDias: "Días 27 al 33",
      diasDuracion: 7,
      titulo: "Control de Versiones (Git/GitHub), Seguridad y Docs",
      objetivoComercial: "Ninguna empresa seria contrata a alguien que versiona archivos como final_v3_bueno ni que expone API Keys o datos personales de clientes (PII) en un repositorio público. Git y GitHub son la infraestructura obligatoria del trabajo técnico remoto y tu evidencia pública número uno ante Hiring Managers: en 30 segundos evalúan si manejas ramas limpias, commits semánticos, Pull Requests revisados, resolución de conflictos sin destruir historial y documentación en inglés técnico lista para producción.",
      herramientaGanadora: {
        nombre: "Git (CLI) + GitHub (Repositorios, PRs, Issues, Secret Scanning y GitHub Pages)",
        costoAproximado: "$0 USD (Plan Free)",
        porQueGana: "Es el estándar absoluto de la industria tech global; alberga el portafolio verificable que exige cualquier reclutador e incluye repositorios privados ilimitados, alertas de secretos filtrados y despliegue estático gratuito."
      },
      decisionInversion: {
        veredictoROI: "Innecesario pagar (lo gratis ya es el estándar)",
        opcionOptima: "$0 USD. GitHub Free ofrece exactamente el mismo flujo profesional de ramas, Pull Requests, llaves SSH y GitHub Pages que usan equipos remotos pagos.",
        planBGratuito: "Es el mismo stack ($0 USD). Como apoyo visual gratuito para inspeccionar el grafo de ramas sin dejar la terminal, instala la extensión Git Graph ($0 USD) en VS Code."
      },
      tuRolDirector: [
        "Entender las 3 áreas de Git (Working Directory, Staging Area, Local Repo) más el remoto (origin) para saber en todo momento qué cambio está guardado, preparado o publicado.",
        "Operar un flujo profesional basado en ramas (Feature Branch Workflow): jamás trabajar directo sobre main, revisar tus propios diffs y consolidar cambios mediante Pull Requests claros.",
        "Aplicar seguridad corporativa estricta: configurar .gitignore, separar credenciales en .env + .env.example, jamás versionar archivos con PII real de clientes y saber que una llave filtrada en Git debe rotarse/revocarse en el proveedor de inmediato (borrarla en otro commit no la elimina del historial).",
        "Resolver Merge Conflicts leyendo los marcadores (<<<<<<<, =======, >>>>>>>) con criterio técnico, y distinguir comandos seguros (git restore, git stash, git revert) de comandos destructivos (git reset --hard, git push --force).",
        "Redactar un README.md ejecutivo en inglés técnico que permita a cualquier ingeniero o cliente comprender la arquitectura y replicar el proyecto en menos de 5 minutos."
      ],
      delegadoAIA: [
        "Generar plantillas base de .gitignore adaptadas a tu sistema operativo y stack para que tú las audites y completes.",
        "Pulir el inglés técnico y claridad de tus descripciones de Pull Request, Issues y README.md a partir de tus notas técnicas reales.",
        "Consultar opciones avanzadas de inspección en git log o secuencias de recuperación ante estados inusuales (como detached HEAD).",
        "Crear listas de verificación de Self-Code Review para auditar tus propios Pull Requests antes de hacer merge."
      ],
      temasClave: [
        {
          id: "e1-b4-t1",
          texto: "Día 27: Configurar Git profesional (user.name, user.email, rama main), generar llaves SSH ed25519, autenticar con GitHub sin contraseñas y ejecutar tu primer ciclo limpio por consola."
        },
        {
          id: "e1-b4-t2",
          texto: "Día 28: Dominar el flujo diario (git status, git add -p, git diff, git commit, git log --oneline --graph) aplicando Conventional Commits (feat:, fix:, docs:, chore:) en inglés técnico."
        },
        {
          id: "e1-b4-t3",
          texto: "Día 29: Blindar seguridad e higiene de datos: diseñar .gitignore robusto, separar .env y .env.example, prohibir archivos con PII real en el repo, auditar historial con git log -p / git ls-files y ejecutar el protocolo real ante fuga de credenciales (rotación inmediata + git rm --cached)."
        },
        {
          id: "e1-b4-t4",
          texto: "Día 30: Operar ramas aisladas (git switch -c, git branch, fast-forward vs. merge commit) y flujo remoto (git fetch vs. git pull, git push) sin contaminar main."
        },
        {
          id: "e1-b4-t5",
          texto: "Día 31: Trabajar con estándar de equipo en GitHub: crear Issues claros, abrir Pull Requests vinculados (Closes #1) con evidencia de pruebas y realizar self-review línea por línea antes de fusionar."
        },
        {
          id: "e1-b4-t6",
          texto: "Día 32: Provocar y resolver manualmente un Merge Conflict real sobre archivos JSON/Markdown, y dominar recuperación segura (git stash, git restore, git revert) frente a los peligros de git reset --hard y git push --force."
        },
        {
          id: "e1-b4-t7",
          texto: "Día 33: Redactar un README.md de nivel contratación en inglés técnico (arquitectura visible, requisitos, guía en menos de 5 minutos, decisiones técnicas), activar GitHub Pages en 15 minutos y verificar la presentación en escritorio y móvil."
        }
      ],
      proyectoPractico: {
        titulo: "Repositorio Auditado con Flujo de Equipo (Issues, Ramas, PRs), Seguridad de Secretos y Publicación en GitHub Pages",
        descripcion: "Migras todos los activos creados en los Bloques 1 al 3 a un repositorio público con estándar real de ingeniería remota. Creas al menos 3 Issues de trabajo, desarrollas cada bloque en su propia rama (feat/data-contracts, feat/notion-github-api-kit, fix/security-gitignore), provocas y resuelves un Merge Conflict documentado, auditas todo el historial de commits garantizando cero secretos y cero PII real filtrada, fusionas vía Pull Requests revisados hacia main y publicas la portada documental en GitHub Pages.",
        entregable: "URL pública en GitHub con Conventional Commits limpios, mínimo 3 Issues y 3 Pull Requests cerrados correctamente, .gitignore + .env.example auditados, README.md profesional en inglés técnico y enlace público activo en GitHub Pages."
      },
      criterioDominio: "Ejecuta este reto técnico de 20 minutos sin copiar comandos de la IA: en un repositorio de práctica, crea dos ramas (feat/schema-update y fix/schema-update), edita deliberadamente las mismas 3 líneas de un archivo JSON en ambas, fusiona la primera a main y fuerza un Merge Conflict al fusionar la segunda. Resuélvelo manualmente dejando un JSON válido, completa el merge commit, simula haber agregado un archivo .env al staging y retíralo sin borrar tu archivo local. Explica en voz alta: ¿qué diferencia git fetch de git pull, por qué nunca haces git reset --hard + push --force en ramas compartidas y qué haces en los primeros 2 minutos si subes una API Key real a GitHub?",
      promptEjecucion: `Actúa como un Tech Lead y Code Reviewer estricto que me entrena en el Bloque 4: Control de Versiones (Git/GitHub), Seguridad Corporativa y Documentación Técnica.

Mi objetivo es operar Git por consola con estándar de equipo remoto y construir un repositorio público que pase el filtro de un CTO o Hiring Manager.

REGLAS ESTRICTAS DE NUESTRA SESIÓN:
1. Exígeme comandos reales de Git por terminal; no me permitas usar botones gráficos sin entender qué operación exacta ejecutan.
2. Rechaza mensajes de commit vagos ("update", "fix", "cambios") y exígeme Conventional Commits claros y concisos en inglés técnico.
3. Ante cualquier problema de Git (merge conflict, rejected push, detached HEAD), pídeme primero la salida exacta de "git status" y "git log --oneline -n 5" para entrenarme a leer el estado del repo.
4. Audita estrictamente higiene de seguridad: verifica que no haya secretos, tokens ni datos personales reales (PII) en el historial.
5. Termina cada día con 2 preguntas de entrevista técnica sobre Git, flujos de equipo o manejo de fugas de credenciales.

CONTEXTO ACTUAL:
- Día actual (27 al 33): [ESCRIBE EL DÍA]
- ID y tema del día: [PEGA EL ID e1-b4-tX Y EL TEMA]

Hazme 2 preguntas rápidas de diagnóstico inicial y lánzame el escenario práctico de repositorio para ejecutar hoy.`
    },
    {
      id: "e1-b5",
      rangoDias: "Días 34 al 40",
      diasDuracion: 7,
      titulo: "Debugging Metódico, Auditoría de IA e Integrador",
      objetivoComercial: "Hoy cualquiera genera payloads, scripts o flujos en segundos con una IA, pero los modelos fallan constantemente en integraciones reales: inventan parámetros inexistentes, mezclan versiones antiguas de APIs, ignoran casos borde o proponen prácticas inseguras. Las empresas y clientes pagan tarifas altas por quien sabe aislar una falla en minutos, auditar críticamente lo que propone la IA contra documentación oficial, proteger datos sensibles (PII) y defender decisiones técnicas en una entrevista o llamada comercial. Este bloque consolida tu criterio de Director de Obra antes de arrancar la Etapa 2.",
      herramientaGanadora: {
        nombre: "Claude Pro (operado como par técnico de auditoría, revisor de arquitectura y simulador de entrevistas)",
        costoAproximado: "~$20 USD/mes (activar recién en el Día 34)",
        porQueGana: "Destaca sobre otras IAs generalistas en razonamiento técnico riguroso, seguimiento de especificaciones largas, lectura de logs/JSON complejos y menor tasa de alucinación al auditar integraciones."
      },
      decisionInversion: {
        veredictoROI: "Alto ROI (muy recomendable invertir)",
        opcionOptima: "Activar Claude Pro (~$20 USD/mes) exactamente en el Día 34. Con un solo pago mensual cubres el cierre y defensa de tu Proyecto Integrador más las primeras 3 semanas de la Etapa 2 (donde ya construyes automatizaciones cobrables). Regla CTO: sigue sin activar autocompletado de código IA en el editor.",
        planBGratuito: "Usar Claude Free para las auditorías más críticas y alternar con Gemini Free o ChatGPT Free para pruebas secundarias o redacción ($0 USD). Pierdes continuidad en sesiones largas, pero puedes completar el 100% del bloque y el Integrador sin gastar dinero."
      },
      tuRolDirector: [
        "Ejecutar un protocolo científico de debugging en 5 pasos (Reproducir -> Leer error exacto -> Aislar capa -> Formular hipótesis -> Verificar arreglo) en lugar de cambiar parámetros al azar.",
        "Identificar rápidamente a qué capa corresponde un fallo real: entorno/CLI, contrato/lógica de datos (JSON Schema/CSV), red/HTTP/Auth/OAuth (API/DevTools) o versionado (Git).",
        "Detectar las 4 alucinaciones más costosas de la IA: endpoints o headers inventados/deprecados, omisión de casos borde e idempotencia, comandos destructivos de consola/Git y vulnerabilidades de seguridad.",
        "Aplicar el protocolo corporativo de sanitización antes de usar IA: jamás pegar tokens, llaves privadas ni PII real de clientes en un prompt; reemplazar siempre por datos sintéticos limpios.",
        "Defender con solvencia técnica y comercial tu Proyecto Integrador ante preguntas difíciles de un CTO, Hiring Manager o cliente B2B."
      ],
      delegadoAIA: [
        "Generar baterías de casos de prueba negativos (payloads maliciosos, bordes extremos y respuestas 429/503 simuladas) para probar la solidez de tu Proyecto Integrador.",
        "Actuar como CTO entrevistador exigente en simulacros cronometrados para detectar huecos en tu explicación técnica.",
        "Cruzar consistencia documental entre tu diagrama Excalidraw, lead.schema.json, tu colección de Postman/Bruno y el README.md.",
        "Dar formato limpio de tabla ejecutiva a los registros técnicos que tú ya diagnosticaste y escribiste en DEBUG_LOG.md."
      ],
      temasClave: [
        {
          id: "e1-b5-t1",
          texto: "Día 34: Aplicar el método científico de debugging en 5 pasos leyendo trazas de error reales (código, capa, causa raíz y evidencia), erradicando el hábito de pegar errores a la IA sin leerlos primero."
        },
        {
          id: "e1-b5-t2",
          texto: "Día 35: Ejecutar un simulacro de fallas multicapa combinando todo lo visto en Etapa 1: diagnosticar si un incidente proviene de CLI/entorno, JSON Schema/CSV, HTTP/OAuth/DevTools o conflicto en Git."
        },
        {
          id: "e1-b5-t3",
          texto: "Día 36: Auditar propuestas técnicas de IA contra documentación oficial en inglés (Notion API y GitHub API), cazando alucinaciones deliberadas de endpoints, cabeceras de versión y fallos de seguridad."
        },
        {
          id: "e1-b5-t4",
          texto: "Día 37: Dominar comunicación técnica y sanitización de contexto para dirigir IA y escalar tickets reales (plantilla profesional: Entorno, Reproducción, Esperado vs. Real, Evidencia sanitizada sin secretos ni PII)."
        },
        {
          id: "e1-b5-t5",
          texto: "Día 38: Ensamblar el Proyecto Integrador completo en un único repositorio limpio: diagrama Excalidraw, contrato lead.schema.json, colección verificada contra Notion API + GitHub Issues API + Webhook real y comandos curl + jq."
        },
        {
          id: "e1-b5-t6",
          texto: "Día 39: Ejecutar pruebas destructivas y redactar DEBUG_LOG.md: provocar y resolver 5 fallas reales (400/422 por esquema, 401/403 de auth/scope, 404, CSV corrupto y Merge Conflict en Git) más 1 caso documentado de alucinación de IA corregida con prueba oficial."
        },
        {
          id: "e1-b5-t7",
          texto: "Día 40: Cerrar la etapa con auditoría final de seguridad (cero secretos/PII en el historial), Pull Request final hacia main, publicación verificada en GitHub Pages y examen oral de defensa técnica de 20 minutos."
        }
      ],
      proyectoPractico: {
        titulo: "Auditoría Forense de Integración Generada por IA y Bitácora DEBUG_LOG.md",
        descripcion: "Recibes un kit de integración B2B generado apresuradamente con IA que falla en producción contra Notion API y GitHub API (contiene 1 header/versión deprecada o endpoint inventado, 1 fallo de permisos/auth 401/403, 1 discrepancia de tipos frente al JSON Schema, 1 fuga simulada de secreto/PII sin .gitignore y 1 conflicto de ramas). Debes aislar y corregir todas las fallas verificando contra documentación oficial, sanitizar el repositorio y dejar evidencia forense reproducible.",
        entregable: "Archivo DEBUG_LOG.md en inglés técnico integrado al repositorio final, con 5 incidentes reales estructurados (Symptom, Layer, Root Cause, Verification Evidence, Fix & Prevention) más la sección AI Hallucination Audit con prueba directa de la documentación oficial."
      },
      criterioDominio: "Supera dos filtros obligatorios antes de pasar al Día 41: (1) Prueba ciega de debugging (15 minutos sin IA): recibe un incidente combinado (una petición curl que falla con 400/401 + un archivo JSON que rompe el contrato + un git status con archivo sensible rastreado) y resuélvelo únicamente leyendo los mensajes de error y la documentación oficial. (2) Defensa de CTO (5 preguntas en vivo sobre tu repositorio publicado): explica sin apuntes el recorrido completo de datos e idempotencia, qué ocurre si Notion o GitHub devuelven 429 Too Many Requests o 503, cómo aseguras que cero secretos y cero PII real entren a Git o a un prompt de IA, cómo aislaste uno de los fallos de tu DEBUG_LOG.md y qué error exacto de la IA descubriste y cómo lo demostraste.",
      promptEjecucion: `Actúa como un CTO y Principal Engineer implacable que dirige mi entrenamiento en el Bloque 5: Debugging Metódico, Auditoría de IA, Privacidad (PII) y Defensa del Proyecto Integrador de la Etapa 1.

Mi objetivo es validar criterio técnico independiente antes de pasar a construir automatizaciones cobrables en la Etapa 2.

REGLAS ESTRICTAS DE NUESTRA SESIÓN:
1. En los días de debugging (34 y 35), preséntame síntomas realistas multicapa (logs, salidas de curl/DevTools, respuestas JSON y git status). Exígeme responder en orden: (a) capa del fallo, (b) hipótesis de causa raíz, y (c) prueba exacta para confirmarla. No me regales la respuesta.
2. En el Día 36 (Auditoría de IA), redacta una especificación de integración contra Notion API o GitHub API que suene convincente pero contenga 3 errores sutiles reales (header faltante/erróneo, fallo de esquema/idempotencia o brecha de seguridad/PII) sin decirme dónde están; evalúa si los detecto todos.
3. En los Días 38 al 40, audita mi Proyecto Integrador buscando cualquier señal de "ejercicio de principiante", inconsistencia entre JSON Schema y API, o falla de seguridad.
4. Al final del Día 40, ejecútame el Examen de Defensa de CTO con 5 preguntas de ataque técnico sobre mi repositorio y dame un veredicto honesto: APROBADO para Etapa 2 o RECHAZADO (indicando exactamente qué debo corregir).

CONTEXTO ACTUAL:
- Día actual (34 al 40): [ESCRIBE EL DÍA]
- ID y tema del día: [PEGA EL ID e1-b5-tX Y EL TEMA]

Confirma el objetivo de hoy y lánzame de inmediato el primer escenario forense de diagnóstico o auditoría.`
    }
  ],
  proyectoIntegrador: {
    titulo: "B2B Lead Intake, Notion CRM Sync & Ops Escalation Blueprint (Plano Técnico, Contrato JSON Schema y Kit Ejecutable de Integración B2B)",
    descripcion: "Diseñarás, validarás contra servicios reales y publicarás el paquete completo de Ingeniería Previa (Technical Discovery & Feasibility Blueprint) para un flujo operativo comercial real: ingesta de prospectos B2B desde dos fuentes (Webhook JSON + lote CSV de ventas), validación estricta mediante JSON Schema (con Regex e idempotencia por clave única), sincronización real de prospectos hacia un CRM en Notion API, creación automática de tickets de escalamiento para leads prioritarios o fallidos mediante GitHub Issues API y notificaciones estructuradas en tiempo real hacia un Webhook activo de Discord o Slack, contemplando explícitamente fallos (4xx/5xx, 429), seguridad de credenciales/Webhooks y sanitización de PII. Todo el paquete se versiona con estándar de equipo en Git/GitHub (Issues, ramas, Pull Requests) y se publica como primera pieza profesional de portafolio en GitHub Pages.",
    valorComercial: "A diferencia de ejercicios de academia con APIs de clima o pruebas falsas, este proyecto es exactamente el entregable de Fase 0 (Technical Discovery & Architecture Specification) que consultores técnicos y agencias de automatización cobran entre $300 y $700 USD a PyMEs antes de desarrollar una automatización, porque demuestra viabilidad real contra el stack del cliente y elimina sobrecostos de integración. Para un Hiring Manager, prueba en un solo enlace público dominio verificable de CLI/jq, lógica e idempotencia, JSON Schema/Regex/CSV, HTTP/APIs reales/DevTools/OAuth/Webhooks, Git/GitHub profesional, higiene de seguridad/PII, debugging forense e inglés técnico operativo — y además funciona como plano directo que automatizarás en producción al comenzar la Etapa 2.",
    entregables: [
      "Repositorio público en GitHub con flujo profesional: historial limpio con Conventional Commits, mínimo 3 Issues y 3 Pull Requests revisados hacia main, .gitignore + .env.example verificados y cero credenciales o PII real en todo el historial.",
      "Arquitectura visual de sistemas (/architecture): archivo editable b2b_lead_ops.excalidraw y exportación b2b_lead_ops.png mostrando el camino feliz (happy path), validación de contrato, deduplicación idempotente, manejo de límites de tasa (429) y rutas de error (fallbacks).",
      "Contrato formal de datos (/schemas): archivo lead.schema.json (JSON Schema válido con required, enum, tipos estrictos y patrones Regex), casos de prueba (lead_valid.json, lead_invalid_cases.json, sales_batch_clean.csv con datos 100% sintéticos sin PII real) y especificación DATA_CONTRACT.md en inglés técnico.",
      "Kit ejecutable contra APIs reales (/api-kit): colección exportada de Postman o Bruno conectada a Notion API, GitHub Issues API y Discord/Slack Webhook + plantilla de variables sin secretos (env.example.json) + CURL_PLAYBOOK.md con comandos curl + jq reproducibles desde terminal.",
      "Bitácora Forense de Debugging y Auditoría de IA (DEBUG_LOG.md): registro documentado en inglés técnico de 5 incidentes reales resueltos (400/422, 401/403, 404, CSV corrupto y Merge Conflict en Git) más 1 caso real de AI Hallucination Audit contrastado con documentación oficial.",
      "Portada pública en GitHub Pages + README.md de nivel contratación: resumen ejecutivo del caso de negocio, diagrama incrustado, estructura del proyecto, guía reproducible en menos de 5 minutos y evidencia real de ejecución en Notion, GitHub Issues y Webhook."
    ]
  }
};
