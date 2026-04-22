export interface FAQ {
  question: string;
  answer: string;
}

export const mainFaqs: FAQ[] = [
  {
    question: "¿La consulta tiene costo?",
    answer:
      "No. La consulta inicial es completamente gratuita. Podés contarnos lo que pasó y vamos a orientarte sin ningún compromiso ni cargo de tu parte.",
  },
  {
    question: "¿Tengo que pagar por adelantado?",
    answer:
      "No. No hay ningún anticipo. Trabajamos con honorarios sobre resultado: solo cobramos si tu caso avanza favorablemente. Si no ganás, no pagás.",
  },
  {
    question: "¿Qué pasa si la aseguradora ya me hizo una oferta?",
    answer:
      "Antes de aceptar cualquier oferta, vale la pena revisarla. Las aseguradoras suelen ofrecer montos muy por debajo del valor real del daño. Podemos analizar la propuesta y decirte si es razonable o si conviene seguir negociando.",
  },
  {
    question: "¿Puedo consultar aunque no tenga toda la documentación?",
    answer:
      "Sí. Para la consulta inicial no necesitás ningún papel. Contanos lo que pasó y nosotros te decimos qué documentación puede ser útil para avanzar. Lo importante es empezar.",
  },
  {
    question: "¿Cuánto tarda el análisis del caso?",
    answer:
      "El análisis inicial es rápido. Una vez que nos contás lo que pasó y compartís los documentos que tengas, te damos una orientación clara en tiempo breve. El proceso de reclamo depende de cada caso, pero te explicamos los tiempos estimados desde el principio.",
  },
  {
    question: "¿Atienden casos de toda Argentina?",
    answer:
      "Principalmente atendemos casos en la provincia de Córdoba. Si tu caso es de otra provincia, escribinos igual y analizamos si podemos ayudarte o derivarte con alguien de confianza.",
  },
  {
    question: "¿Qué pasa si hubo daños materiales y también lesiones?",
    answer:
      "Podés reclamar por ambos conceptos. Los daños materiales (reparación del vehículo) y las lesiones físicas o psicológicas son rubros distintos que se reclaman de forma conjunta. No tenés que elegir uno solo.",
  },
  {
    question: "¿Conviene aceptar la primera oferta de la aseguradora?",
    answer:
      "En general, no. La primera oferta casi siempre está por debajo de lo que corresponde. Las aseguradoras esperan que no sepas cuánto vale tu reclamo. Por eso vale la pena revisarla con alguien que conozca los parámetros reales antes de cerrar cualquier acuerdo.",
  },
  {
    question: "¿Qué pasa si la aseguradora no responde?",
    answer:
      "La ley establece plazos para que la aseguradora se pronuncie. Si no lo hace, se habilita la vía judicial. La demora no te perjudica: al contrario, puede generar intereses a tu favor. Escribinos y te contamos cómo proceder.",
  },
];

export const reclamoFaqs: FAQ[] = [
  {
    question: "¿Cuál es el primer paso para hacer el reclamo a la aseguradora?",
    answer:
      "El primer paso es la denuncia formal del siniestro ante la compañía aseguradora del responsable. Conviene hacerlo por escrito y conservar el número de expediente. Desde ese momento corren los plazos legales. Un abogado puede acompañarte desde el inicio para que ningún detalle quede mal registrado.",
  },
  {
    question: "¿Qué cubre realmente la aseguradora en un accidente de tránsito?",
    answer:
      "La cobertura mínima obligatoria (seguro de responsabilidad civil) cubre daños corporales a terceros, muerte, incapacidad y gastos médicos. No cubre automáticamente los daños al propio vehículo ni el lucro cesante, salvo pólizas especiales. En un reclamo judicial se puede exigir todo el daño demostrable.",
  },
  {
    question: "¿Qué hago si la aseguradora me dice que el accidente 'no está cubierto'?",
    answer:
      "Esa respuesta no siempre es válida. Las aseguradoras usan exclusiones de cobertura que a veces son cuestionables legalmente. Necesitás la negativa por escrito y la póliza completa. Un abogado puede analizar si la exclusión es sostenible o si podés igualmente reclamar.",
  },
  {
    question: "¿Cuánto tiempo demora el proceso de reclamo?",
    answer:
      "Un reclamo extrajudicial bien llevado puede resolverse en 3 a 6 meses. Si va a juicio, los plazos en Córdoba varían entre 1 y 3 años dependiendo de la complejidad. Durante ese tiempo seguís con tu vida normal; nosotros nos ocupamos del proceso.",
  },
];

export const noPagaFaqs: FAQ[] = [
  {
    question: "¿Qué pasa legalmente cuando una aseguradora se niega a pagar?",
    answer:
      "Cuando la aseguradora rechaza injustificadamente o no responde en plazo, habilitás la vía judicial. El rechazo infundado puede generar intereses moratorios y, en algunos casos, daño punitivo. La parte perdedora suele cargar con las costas del proceso.",
  },
  {
    question: "¿La aseguradora puede cancelar mi póliza después de un accidente?",
    answer:
      "No puede cancelarla retroactivamente para evitar pagar un siniestro ya ocurrido. La cobertura existe al momento del accidente y eso determina la responsabilidad. Si lo intentan, es una práctica abusiva con respuesta legal.",
  },
  {
    question: "¿Puedo demandar a la aseguradora directamente?",
    answer:
      "Sí. En Argentina podés demandar directamente a la aseguradora del responsable en el mismo juicio que al conductor culpable (acción directa). Esto es fundamental cuando el conductor no tiene bienes propios para responder.",
  },
  {
    question: "¿Qué es el daño punitivo y cuándo aplica?",
    answer:
      "El daño punitivo es una multa adicional que el juez puede imponer a la aseguradora cuando su conducta fue especialmente reprochable: dilación maliciosa, oferta irrisoria deliberada, negativa sin fundamento serio. Está regulado en el Código Civil y Comercial y puede representar un monto importante.",
  },
];

export const cordobaFaqs: FAQ[] = [
  {
    question: "¿Los juicios de accidentes en Córdoba son muy largos?",
    answer:
      "La duración promedio en los Juzgados Civiles de Córdoba oscila entre 18 meses y 3 años para casos que van a juicio completo. Muchos casos se resuelven antes por acuerdo extrajudicial. El fuero civil tiene procedimientos relativamente ágiles para accidentes de tránsito.",
  },
  {
    question: "¿Cuáles son los valores de referencia de indemnización en Córdoba?",
    answer:
      "Los Tribunales de Córdoba aplican los parámetros del Código Civil y Comercial (art. 1746) más tablas de incapacidad. El valor varía según edad, ingreso e incapacidad. También se reconocen daño moral, daño psicológico y gastos médicos. En la consulta podemos mostrarte precedentes judiciales recientes.",
  },
  {
    question: "¿En qué juzgado se presenta un juicio por accidente en Córdoba?",
    answer:
      "En los Juzgados Civiles y Comerciales de la ciudad de Córdoba. La competencia puede variar según el monto reclamado y el lugar donde ocurrió el accidente. Si el hecho ocurrió fuera de la capital, analizamos cuál es el tribunal correspondiente.",
  },
];
