export type ServicePageData = {
  number: string
  slug: string
  navLabel: string
  title: string
  cardText: string
  eyebrow: string
  headline: string
  intro: string
  overviewTitle: string
  overview: string
  offerings: { title: string; text: string }[]
  faqs: { question: string; answer: string }[]
}

export const servicePages: ServicePageData[] = [
  {
    number: '01',
    slug: 'traducciones-tecnico-cientificas',
    navLabel: 'Traducciones técnico-científicas',
    title: 'Traducciones técnico-científicas',
    cardText: 'Traducción especializada para documentación farmacéutica, científica y regulatoria.',
    eyebrow: 'Precisión documental',
    headline: 'Traducciones con rigor técnico.',
    intro: 'Apoyamos a empresas farmacéuticas y de salud con traducciones especializadas, cuidando la terminología técnica y el formato de la documentación.',
    overviewTitle: 'Cada término importa.',
    overview: 'El equipo trabaja con documentación farmacéutica, biológica, clínica y regulatoria en español e inglés. La web oficial señala que sus documentos se preparan considerando los formatos solicitados por autoridades sanitarias de la región.',
    offerings: [
      { title: 'Inglés a español', text: 'Traducción de documentos farmacéuticos, científicos y regulatorios.' },
      { title: 'Español a inglés', text: 'Traducciones inversas de documentación técnico-farmacéutica y regulatoria para procesos internacionales.' },
      { title: 'Documentación médico-clínica', text: 'Traducción de textos y documentos clínicos con terminología especializada.' },
      { title: 'Material promocional', text: 'Traducción y adaptación de materiales publicitarios para la industria farmacéutica.' },
    ],
    faqs: [
      { question: '¿Qué tipo de documentos pueden traducir?', answer: 'La oferta publicada incluye documentación farmacéutica, científica, regulatoria, promocional y médico-clínica.' },
      { question: '¿A qué autoridades se dirigen estas traducciones?', answer: 'La web oficial menciona AGEMED, SENASAG, DIGEMID, DIGESA, INS e ISP como entidades cuyos requisitos documentales se consideran.' },
    ],
  },
  {
    number: '02',
    slug: 'gestion-calidad-certificaciones',
    navLabel: 'Gestión de calidad y certificaciones',
    title: 'Gestión de calidad y certificaciones',
    cardText: 'Auditorías y acompañamiento en buenas prácticas y aseguramiento de calidad.',
    eyebrow: 'Calidad y cumplimiento',
    headline: 'Calidad que fortalece tus operaciones.',
    intro: 'Acompañamos a establecimientos farmacéuticos, logísticos y productivos en auditorías, certificaciones, recertificaciones y autorizaciones sanitarias.',
    overviewTitle: 'Calidad en cada etapa.',
    overview: 'El trabajo busca apoyar el cumplimiento de normas nacionales e internacionales, fortaleciendo la calidad, seguridad y trazabilidad de las operaciones.',
    offerings: [
      { title: 'Auditorías de cadena de suministro', text: 'Revisión integral de los procesos y su cumplimiento normativo.' },
      { title: 'Buenas Prácticas de Almacenamiento', text: 'Asesoría para implementar y certificar BPA en productos farmacéuticos, dispositivos médicos y productos sanitarios.' },
      { title: 'Distribución y transporte', text: 'Consultoría en Buenas Prácticas de Distribución y Transporte (BPD).' },
      { title: 'Buenas Prácticas de Manufactura', text: 'Asesoría en BPM para la obtención o renovación de certificaciones farmacéuticas.' },
      { title: 'Auditoría técnica de establecimientos', text: 'Acompañamiento para iniciar o reiniciar actividades, ampliar almacenes o transferir procesos de almacenamiento.' },
      { title: 'Aseguramiento de calidad', text: 'Posibilidad de tercerizar integralmente esta área con Businessman SRL.' },
    ],
    faqs: [
      { question: '¿Qué buenas prácticas abarca el servicio?', answer: 'La oferta oficial incluye BPA, BPD y BPM para actividades de almacenamiento, distribución, transporte y manufactura.' },
      { question: '¿Se puede solicitar apoyo para ampliar un almacén?', answer: 'Sí. La web oficial incluye auditorías y asesoría técnica para expansión de almacenes y transferencia de procesos de almacenamiento.' },
    ],
  },
  {
    number: '03',
    slug: 'asuntos-regulatorios',
    navLabel: 'Asuntos regulatorios',
    title: 'Asuntos regulatorios',
    cardText: 'Gestión y consultoría regulatoria para productos y establecimientos de salud.',
    eyebrow: 'Regulación sanitaria',
    headline: 'Acompañamiento durante el ciclo regulatorio.',
    intro: 'Apoyamos la gestión regulatoria de productos y establecimientos, desde el registro sanitario y sus modificaciones hasta el mantenimiento de los registros.',
    overviewTitle: 'Decisiones regulatorias mejor informadas.',
    overview: 'Businessman SRL publica experiencia en proyectos para productos de distintos mercados y asesoría adaptada a los requisitos de cada país. El alcance abarca productos farmacéuticos y sanitarios, además de alimentos y bebidas industrializados.',
    offerings: [
      { title: 'Registros sanitarios', text: 'Consultoría, auditoría y gestión de registros, reinscripciones y modificaciones para medicamentos, biológicos, productos naturales, cosméticos, dietéticos, dispositivos médicos y productos para la salud.' },
      { title: 'Alimentos e insumos', text: 'Asesoría para alimentos y bebidas industrializados, aditivos e insumos químicos, según los requisitos de las autoridades competentes.' },
      { title: 'Establecimientos farmacéuticos', text: 'Gestiones relacionadas con inicio o reinicio de actividades, expansión, traslado y actualización de almacenes y procesos.' },
      { title: 'Productos controlados', text: 'Asesoría para la gestión regulatoria de psicotrópicos, precursores y narcóticos.' },
      { title: 'Tercerización regulatoria', text: 'Apoyo para delegar la gestión de asuntos regulatorios de productos farmacéuticos, dispositivos médicos y productos sanitarios.' },
      { title: 'Viabilidad regulatoria', text: 'Estudios para evaluar decisiones de entrada a mercados, lanzamientos, producción o ensamblaje local.' },
    ],
    faqs: [
      { question: '¿Qué categorías de productos contempla el servicio?', answer: 'La oferta publicada incluye productos farmacéuticos, biológicos, naturales, cosméticos, dietéticos, dispositivos médicos, productos para la salud, alimentos, bebidas e insumos químicos.' },
      { question: '¿En qué países se mencionan autoridades regulatorias?', answer: 'La web oficial cita autoridades de Bolivia, Perú y Chile, así como entidades de inocuidad alimentaria. Los requisitos dependen del producto y el mercado.' },
    ],
  },
  {
    number: '04',
    slug: 'farmacovigilancia-tecnovigilancia',
    navLabel: 'Farmacovigilancia y tecnovigilancia',
    title: 'Farmacovigilancia y tecnovigilancia',
    cardText: 'Sistemas, auditorías y soporte técnico para vigilancia sanitaria.',
    eyebrow: 'Seguridad de productos',
    headline: 'Vigilancia sanitaria con seguimiento especializado.',
    intro: 'Diseñamos, implementamos y mantenemos sistemas de farmacovigilancia y tecnovigilancia, y apoyamos a empresas del sector salud en su gestión continua.',
    overviewTitle: 'Seguridad y cumplimiento continuos.',
    overview: 'Businessman SRL indica que acompaña a empresas farmacéuticas, biotecnológicas y sanitarias desde 2012. La oferta considera requisitos de autoridades de Bolivia, Perú y Chile.',
    offerings: [
      { title: 'Sistemas de vigilancia', text: 'Diseño, implementación y mantenimiento de sistemas de Buenas Prácticas de Farmacovigilancia y Tecnovigilancia.' },
      { title: 'Auditorías y procedimientos', text: 'Auditorías técnicas y elaboración, implementación o actualización de POE.' },
      { title: 'Gestión de seguridad', text: 'Planes de Gestión de Riesgos, Informes Periódicos de Seguridad y evaluación de sospechas de reacciones adversas.' },
      { title: 'Literatura científica', text: 'Búsqueda y análisis de literatura en fuentes y publicaciones nacionales e internacionales.' },
      { title: 'Representación local', text: 'Representación de farmacovigilancia y tecnovigilancia en Bolivia, Perú y Chile.' },
      { title: 'Soporte especializado', text: 'Asesoría sobre productos controlados, inteligencia regulatoria, traducción técnica y capacitación de equipos.' },
    ],
    faqs: [
      { question: '¿Desde cuándo ofrece experiencia en esta área?', answer: 'La web oficial indica que su equipo acompaña a empresas del sector desde 2012.' },
      { question: '¿Incluye capacitación y elaboración de procedimientos?', answer: 'Sí. La oferta publicada incluye capacitación especializada y elaboración, implementación y actualización de POE.' },
    ],
  },
  {
    number: '05',
    slug: 'headhunting-seleccion-personal',
    navLabel: 'Headhunting y selección de personal',
    title: 'Headhunting y selección de personal',
    cardText: 'Selección de perfiles técnicos, operativos y profesionales para sectores regulados.',
    eyebrow: 'Talento especializado',
    headline: 'Conecta con el talento que tu operación necesita.',
    intro: 'Apoyamos a empresas farmacéuticas, cosméticas y de dispositivos médicos en la búsqueda y selección de personal según sus necesidades técnicas y organizacionales.',
    overviewTitle: 'Perfiles alineados a cada puesto.',
    overview: 'El proceso publicado considera tanto las competencias técnicas y regulatorias del cargo como la cultura de la organización y las necesidades específicas del cliente.',
    offerings: [
      { title: 'Personal técnico y operativo', text: 'Selección para producción, envasado, reacondicionamiento y almacenamiento.' },
      { title: 'Especialistas farmacéuticos', text: 'Evaluación de perfiles para asuntos regulatorios, aseguramiento de calidad, farmacovigilancia, tecnovigilancia, dirección técnica, control de calidad y producción.' },
      { title: 'Equipos administrativos y comerciales', text: 'Apoyo para seleccionar perfiles administrativos, comerciales, contables, logísticos y operativos.' },
      { title: 'Definición de perfiles', text: 'Trabajo conjunto para definir responsabilidades, habilidades y competencias requeridas para cada cargo.' },
    ],
    faqs: [
      { question: '¿Qué sectores cubre la selección?', answer: 'La web oficial destaca los sectores farmacéutico, cosmético y de dispositivos médicos.' },
      { question: '¿Pueden ayudar a definir el perfil antes de buscar candidatos?', answer: 'Sí. La oferta contempla analizar y definir los perfiles laborales junto al cliente.' },
    ],
  },
  {
    number: '06',
    slug: 'importaciones-servicios-logisticos',
    navLabel: 'Importaciones y servicios logísticos',
    title: 'Importaciones y servicios logísticos',
    cardText: 'Asistencia para importación, inventarios, almacenes y operaciones logísticas.',
    eyebrow: 'Importación y logística',
    headline: 'Una cadena de suministro mejor coordinada.',
    intro: 'Acompañamos importaciones y procesos logísticos para productos farmacéuticos, dispositivos médicos y cosméticos, con atención a los requisitos técnicos y regulatorios.',
    overviewTitle: 'Del documento al movimiento del producto.',
    overview: 'El servicio reúne gestión de importación, control de inventarios y almacenes, seguimiento de la distribución y soporte administrativo para la cadena de suministro.',
    offerings: [
      { title: 'Gestión de importaciones', text: 'Asesoría y gestión de importación de productos farmacéuticos, dispositivos médicos y cosméticos.' },
      { title: 'Inventarios y almacenes', text: 'Acompañamiento para organizar inventarios, control de stock y trazabilidad.' },
      { title: 'Monitoreo logístico', text: 'Supervisión y asesoría durante la distribución para apoyar el control de los productos en el transporte.' },
      { title: 'Soporte de cadena de suministro', text: 'Apoyo documental, administrativo y operativo para almacenamiento y distribución.' },
    ],
    faqs: [
      { question: '¿Qué productos contempla el servicio de importación?', answer: 'La web oficial menciona productos farmacéuticos, dispositivos médicos y cosméticos.' },
      { question: '¿El servicio también considera inventario y distribución?', answer: 'Sí. La oferta publicada incluye inventarios, almacenes, trazabilidad y monitoreo logístico durante la distribución.' },
    ],
  },
  {
    number: '07',
    slug: 'representacion-regulatoria',
    navLabel: 'Representación regulatoria',
    title: 'Representación regulatoria',
    cardText: 'Representación local para acompañar el ingreso de productos a Bolivia y Perú.',
    eyebrow: 'Acceso a mercados',
    headline: 'Una presencia local para tu estrategia regional.',
    intro: 'Acompañamos a empresas extranjeras que buscan comercializar productos en Bolivia o Perú y requieren representación regulatoria local.',
    overviewTitle: 'Representación y titularidad diferenciadas.',
    overview: 'Businessman SRL informa en su web que cuenta con permisos de AGEMED y DIGEMID para realizar representación local. También explica que separa la tenencia del registro sanitario de la representación comercial.',
    offerings: [
      { title: 'Representación local', text: 'Acompañamiento regulatorio para empresas extranjeras interesadas en los mercados de Bolivia y Perú.' },
      { title: 'Registros sanitarios', text: 'Gestión para obtener y mantener registros de productos farmacéuticos, biológicos, dietéticos, dispositivos médicos y cosméticos.' },
      { title: 'Soporte durante el ingreso', text: 'Acompañamiento regulatorio mientras la empresa desarrolla los procesos para establecer sus filiales.' },
      { title: 'Titularidad del producto', text: 'La propuesta publicada diferencia la titularidad del registro sanitario de la representación comercial.' },
    ],
    faqs: [
      { question: '¿En qué mercados se ofrece representación local?', answer: 'La web oficial se refiere a Bolivia y Perú, y menciona permisos de AGEMED y DIGEMID.' },
      { question: '¿La representación comercial implica ceder la titularidad del producto?', answer: 'La información oficial indica que separan la titularidad del registro sanitario de la representación comercial.' },
    ],
  },
  {
    number: '08',
    slug: 'inteligencia-regulatoria',
    navLabel: 'Inteligencia regulatoria',
    title: 'Inteligencia regulatoria',
    cardText: 'Información normativa y análisis para respaldar decisiones de mercado.',
    eyebrow: 'Análisis estratégico',
    headline: 'Información regulatoria para decidir con perspectiva.',
    intro: 'Reunimos y analizamos información normativa para ayudar a las empresas a evaluar decisiones y cambios que impactan los mercados farmacéuticos.',
    overviewTitle: 'Entender el entorno antes de avanzar.',
    overview: 'La web oficial describe actualización constante sobre normativa local e internacional y seguimiento de temas del sector salud en Bolivia, Perú y Chile.',
    offerings: [
      { title: 'Seguimiento normativo', text: 'Análisis de nuevas normas y disposiciones, con evaluación de su impacto en el mercado farmacéutico regional.' },
      { title: 'Informes técnicos', text: 'Preparación de informes sobre regulaciones que inciden en sectores públicos y privados.' },
      { title: 'Tendencias regionales', text: 'Reportes sobre el entorno regulatorio de Bolivia, Perú y Chile.' },
      { title: 'Búsqueda de distribuidores', text: 'Asistencia en la búsqueda y evaluación de distribuidores locales para apoyar la expansión comercial.' },
    ],
    faqs: [
      { question: '¿Qué países contempla el análisis regional?', answer: 'La web oficial menciona el entorno regulatorio de Bolivia, Perú y Chile.' },
      { question: '¿El servicio incluye apoyo para buscar distribuidores?', answer: 'Sí. La oferta publicada incluye asistencia en la búsqueda y evaluación de distribuidores locales.' },
    ],
  },
]
