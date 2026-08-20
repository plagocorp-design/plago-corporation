import { Contrato } from '../types/admin';
import { getDetalleServicio } from './detalles-servicios-contrato';

export type VersionContrato = 'ligera' | 'blindada';

export const generarContenidoContrato = (c: Contrato, version: VersionContrato = 'blindada'): string => {
  if (version === 'ligera') return generarContratoLigero(c);
  return generarContratoBlindado(c);
};

const generarContratoLigero = (c: Contrato): string => {
  const precioLetras = numeroALetras(c.servicio.precioTotal);
  const detalle = getDetalleServicio(c.servicio.slug || '', c.servicio.plan || '');

  const incluyeLista = detalle
    ? detalle.queIncluye.map(item => `- ${item}`).join('\n')
    : (c.servicio.incluye || []).map(item => `- ${item}`).join('\n');

  const noIncluyeLista = detalle
    ? detalle.queNoIncluye.map(item => `- ${item}`).join('\n')
    : '';

  const bonosValor = (c.bonosValor && c.bonosValor.length > 0)
    ? c.bonosValor.map(item => `- ${item}`).join('\n')
    : '';

  const cuotasTabla = c.pago.cuotas.length > 0
    ? c.pago.cuotas.map((cuota, i) => `| ${i + 1} | $${cuota.monto.toLocaleString('es-CO')} COP | ${cuota.fecha} | ${i === 0 ? 'Anticipo / inicio' : `Cuota ${i + 1}`} |`).join('\n')
    : '| 1 | A convenir | A convenir | Anticipo / inicio |';

  const fechaCreacion = new Date(c.fechaCreacion);
  const dia = fechaCreacion.getDate();
  const mes = fechaCreacion.toLocaleDateString('es-CO', { month: 'long' });
  const anio = fechaCreacion.getFullYear();

  return `# CONTRATO DE PRESTACIÓN DE SERVICIOS DIGITALES
## No. ${c.numeroContrato} — Versión Ligera

---

Entre los suscritos a saber:

**EL PRESTADOR:** **${c.prestador.nombre}**, mayor de edad, identificado con Cédula de Ciudadanía No. ${c.prestador.cedula}, actuando en nombre propio y bajo la marca comercial **${c.prestador.empresa}**, con domicilio en Bogotá D.C., correo electrónico ${c.prestador.email}, quien en adelante se denominará **EL PRESTADOR**; y

**EL CLIENTE:** **${c.cliente.nombre}**, identificado con C.C./NIT No. ${c.cliente.nitCedula}, con domicilio en ${c.cliente.direccion || 'Bogotá D.C.'}, correo electrónico **${c.cliente.email}** y teléfono ${c.cliente.telefono}, quien en adelante se denominará **EL CLIENTE**;

Conjuntamente denominadas **LAS PARTES**, hemos convenido celebrar el presente contrato, que se regirá por las siguientes:

---

## CLÁUSULA PRIMERA — OBJETO

EL PRESTADOR se obliga a prestar a EL CLIENTE el servicio de **${c.servicio.tipo}${c.servicio.plan ? ` — Plan ${c.servicio.plan}` : ''}**, conforme al siguiente alcance:

${incluyeLista || '- Servicio según acuerdo entre las partes'}

${noIncluyeLista ? `**No incluye:**\n${noIncluyeLista}` : ''}

${bonosValor ? `**Valor agregado incluido:**\n${bonosValor}` : ''}

## CLÁUSULA SEGUNDA — VALOR Y PAGO

**Valor total:** **$${c.servicio.precioTotal.toLocaleString('es-CO')} COP (${precioLetras} PESOS MONEDA CORRIENTE)**.

${c.pago.descuentoAplicado > 0 ? `**Descuento condicionado:** $${c.pago.descuentoAplicado.toLocaleString('es-CO')} COP. Si EL CLIENTE incurre en mora > 5 días, el descuento se revoca automáticamente.` : ''}

**Plan de pagos:**

| Cuota | Valor | Fecha límite | Concepto |
|---|---|---|---|
${cuotasTabla}

**Medio de pago:** ${c.pago.metodoPago || 'A convenir'}. El pago se confirma con acreditación efectiva de los fondos.

## CLÁUSULA TERCERA — MORA E INTERESES

**Mora automática.** EL CLIENTE se constituye en mora por el solo vencimiento del plazo, sin necesidad de requerimiento (art. 1608 CC).

**Intereses moratorios.** Las sumas en mora causan intereses a la tasa máxima legal permitida, liquidados día a día.

**Suspensión.** A los **cinco (5) días calendario** de mora, EL PRESTADOR puede suspender el servicio sin aviso previo. Los plazos se congelan.

## CLÁUSULA CUARTA — REVISIONES Y APROBACIÓN

Se incluyen **${detalle?.revisiones || 'una (1)'} ronda(s)** de ajustes por entregable. Cada ronda debe enviarse consolidada en un único mensaje.

**Aprobación tácita.** Si EL CLIENTE no responde en **tres (3) días hábiles**, el entregable se aprueba definitivamente.

**Cambios de alcance.** Toda modificación requiere acuerdo escrito y pago adicional.

## CLÁUSULA QUINTA — PROPIEDAD INTELECTUAL

Acreditado el pago total, EL PRESTADOR cede los derechos de uso sobre los entregables finales. Los derechos morales son irrenunciables.

EL PRESTADOR conserva sus herramientas, metodologías y componentes reutilizables.

## CLÁUSULA SEXTA — RESPONSABILIDAD

Las obligaciones de EL PRESTADOR son de **medio, no de resultado**. No garantiza ventas, alcance ni resultados económicos.

EL PRESTADOR responde únicamente por errores de ejecución imputables a él, subsanables dentro de los 10 días hábiles siguientes a la notificación.

## CLÁUSULA SÉPTIMA — TERMINACIÓN

**Por mutuo acuerdo** o por vencimiento del plazo.

**Por incumplimiento.** Si la mora supera **treinta (30) días**, EL PRESTADOR puede declarar terminado el contrato y exigir el valor de lo ejecutado.

**Desistimiento.** EL CLIENTE puede desistir con 30 días de aviso, pagando lo ejecutado y una penalidad del **quince por ciento (15%)** del saldo pendiente.

## CLÁUSULA OCTAVA — CONFIDENCIALIDAD

LAS PARTES mantendrán reserva sobre la información conocida durante el contrato, por **un (1) año** después de su terminación.

## CLÁUSULA NOVENA — NOTIFICACIONES

Las notificaciones se envían a los correos y números indicados en el encabezado. Se entienden recibidas al día hábil siguiente.

## CLÁUSULA DÉCIMA — LEY APLICABLE

El contrato se rige por las leyes de Colombia. Las controversias se resolverán ante los jueces de Bogotá D.C.

---

${c.fechaInicio || 'A convenir'} — ${c.fechaEntregaEstimada || 'A convenir'}

---

## FIRMAS

En señal de conformidad, LAS PARTES suscriben el presente contrato en la ciudad de Bogotá D.C., a los ${dia} días del mes de ${mes} de ${anio}.

<br>

| **EL PRESTADOR** | **EL CLIENTE** |
|---|---|
| _________________________ | _________________________ |
| **${c.prestador.nombre}** | **${c.cliente.nombre}** |
| C.C. ${c.prestador.cedula} | C.C./NIT ${c.cliente.nitCedula} |
| ${c.prestador.email} | ${c.cliente.email} |
`.trim();
};

const generarContratoBlindado = (c: Contrato): string => {
  const precioLetras = numeroALetras(c.servicio.precioTotal);
  const detalle = getDetalleServicio(c.servicio.slug || '', c.servicio.plan || '');

  const incluyeLista = detalle
    ? detalle.queIncluye.map(item => `- ${item}`).join('\n')
    : (c.servicio.incluye || []).map(item => `- ${item}`).join('\n');

  const noIncluyeLista = detalle
    ? detalle.queNoIncluye.map(item => `- ${item}`).join('\n')
    : '';

  const bonosValor = (c.bonosValor && c.bonosValor.length > 0)
    ? c.bonosValor.map(item => `- ${item}`).join('\n')
    : '';

  const formatosEntrega = detalle
    ? detalle.formatosEntrega.map(item => `- ${item}`).join('\n')
    : '';

  const entregables = detalle
    ? detalle.entregables.map(item => `- ${item}`).join('\n')
    : '';

  const resCliente = detalle
    ? detalle.responsabilidadesCliente.map(item => `- ${item}`).join('\n')
    : '';

  const notas = detalle?.notasImportantes
    ? detalle.notasImportantes.map(nota => `- ${nota}`).join('\n')
    : '';

  const fechaCreacion = new Date(c.fechaCreacion);
  const dia = fechaCreacion.getDate();
  const mes = fechaCreacion.toLocaleDateString('es-CO', { month: 'long' });
  const anio = fechaCreacion.getFullYear();

  const cuotasTabla = c.pago.cuotas.length > 0
    ? c.pago.cuotas.map((cuota, i) => `| ${i + 1} | $${cuota.monto.toLocaleString('es-CO')} COP | ${cuota.fecha} | ${i === 0 ? 'Anticipo / inicio' : `Cuota ${i + 1}`} |`).join('\n')
    : '| 1 | A convenir | A convenir | Anticipo / inicio |';

  return `# CONTRATO DE PRESTACIÓN DE SERVICIOS DIGITALES
## No. ${c.numeroContrato}

---

Entre los suscritos a saber:

**EL PRESTADOR:** **${c.prestador.nombre}**, mayor de edad, identificado con Cédula de Ciudadanía No. ${c.prestador.cedula}, actuando en nombre propio y bajo la marca comercial **${c.prestador.empresa}**, con domicilio en la ciudad de Bogotá D.C., correo electrónico ${c.prestador.email} y teléfono ${c.prestador.whatsapp}, quien en adelante se denominará **EL PRESTADOR**; y

**EL CLIENTE:** **${c.cliente.nombre}**, identificado con C.C./NIT No. ${c.cliente.nitCedula}, con domicilio en ${c.cliente.direccion || 'Bogotá D.C.'}, correo electrónico **${c.cliente.email}** y teléfono ${c.cliente.telefono}, actuando en nombre propio, quien en adelante se denominará **EL CLIENTE**;

Conjuntamente denominadas **LAS PARTES**, hemos convenido celebrar el presente **Contrato de Prestación de Servicios Digitales**, que se regirá por lo dispuesto en los artículos 1495 y siguientes, 1602, 1608, 1610, 1613, 1615 y 1592 del Código Civil Colombiano, los artículos 822 y siguientes del Código de Comercio, y en particular por las siguientes:

---

## CLÁUSULA PRIMERA — DEFINICIONES

Para efectos de interpretación del presente contrato se entenderá por:

**a) Entregable:** cada uno de los productos, archivos o resultados concretos descritos en la Cláusula Segunda.
**b) Ronda de ajustes:** una (1) solicitud consolidada de correcciones sobre un entregable ya presentado, remitida en un único mensaje y dentro del plazo de aprobación.
**c) Insumos del Cliente:** información, textos, logotipos, fotografías, accesos, credenciales, licencias y cualquier material que EL CLIENTE debe suministrar para que EL PRESTADOR pueda ejecutar.
**d) Día hábil:** de lunes a viernes, excluyendo festivos en Colombia, entre las 8:00 a. m. y las 6:00 p. m.
**e) Aprobación tácita:** la que opera cuando EL CLIENTE no se pronuncia sobre un entregable dentro del plazo previsto en la Cláusula Sexta.
**f) Cambio de alcance:** toda solicitud que exceda lo expresamente pactado en la Cláusula Segunda.

---

## CLÁUSULA SEGUNDA — OBJETO Y ALCANCE

**2.1.** EL PRESTADOR se obliga, con plena autonomía técnica, administrativa y directiva, a prestar a EL CLIENTE el servicio de **${c.servicio.tipo}${c.servicio.plan ? ` — Plan ${c.servicio.plan}` : ''}**, conforme al alcance que se detalla a continuación.

**2.2. EL SERVICIO INCLUYE, ÚNICA Y EXCLUSIVAMENTE:**

${incluyeLista || '- Servicio según acuerdo entre las partes'}

${noIncluyeLista ? `**2.3. EL SERVICIO NO INCLUYE (exclusiones expresas):**

${noIncluyeLista}

**2.4. Regla de interpretación restrictiva.** El alcance de este contrato es **taxativo y no enunciativo**. Todo aquello que no esté expresamente incluido en el numeral 2.2 se entiende excluido, aun cuando resulte conexo, accesorio, complementario, habitual en el mercado o necesario para el aprovechamiento del entregable.` : '**2.3. Regla de interpretación restrictiva.** El alcance de este contrato es **taxativo y no enunciativo**. Todo aquello que no esté expresamente incluido en el numeral 2.2 se entiende excluido.'}

${formatosEntrega ? `**2.5. Formatos de entrega:**\n${formatosEntrega}` : ''}

${entregables ? `**2.6. Entregables específicos:**\n${entregables}` : ''}

${bonosValor ? `**2.7. Valor agregado incluido (bonos sin costo adicional):**\n${bonosValor}` : ''}

${c.servicio.descripcion ? `**2.8. Descripción adicional:**\n${c.servicio.descripcion}` : ''}

---

## CLÁUSULA TERCERA — VALOR Y FORMA DE PAGO

**3.1. Valor total.** El valor total del contrato es de **$${c.servicio.precioTotal.toLocaleString('es-CO')} COP (${precioLetras} PESOS MONEDA CORRIENTE)**, suma que no incluye impuestos, retenciones ni gastos de terceros salvo mención expresa.

${c.pago.descuentoAplicado > 0 ? `**3.2. Descuento condicionado.** Se aplica un descuento de **$${c.pago.descuentoAplicado.toLocaleString('es-CO')} COP**. **Este descuento está sujeto a condición resolutoria expresa:** si EL CLIENTE incurre en mora superior a cinco (5) días calendario en cualquier cuota, el descuento se entenderá revocado de pleno derecho y el valor descontado se reincorporará automáticamente al saldo adeudado, sin necesidad de requerimiento alguno.\n` : ''}**3.3. Plan de pagos.**

| Cuota | Valor | Fecha límite | Concepto |
|---|---|---|---|
${cuotasTabla}

**3.4. Anticipo obligatorio y condición de inicio.** EL PRESTADOR **no está obligado a iniciar la ejecución** ni a destinar recurso alguno hasta tanto se acredite el pago efectivo del anticipo. El anticipo es **no reembolsable** una vez iniciada la ejecución, y se imputa a título de reserva de agenda, planeación y costos irrecuperables.

**3.5. Medio de pago.** ${c.pago.metodoPago || 'A convenir'}. El pago solo se entiende realizado con el **acreditamiento efectivo de los fondos**; el envío de comprobantes, capturas de pantalla o soportes no constituye pago.

**3.6. Imputación de pagos.** Todo pago recibido se imputará en el siguiente orden, sin que EL CLIENTE pueda variarlo: **(i)** gastos de cobranza, **(ii)** intereses de mora causados, **(iii)** cláusula penal si se hubiere causado, **(iv)** capital de la cuota más antigua.

**3.7. Prohibición de compensación y descuentos unilaterales.** EL CLIENTE **renuncia expresamente** a efectuar descuentos, retenciones o compensaciones unilaterales sobre los valores pactados por cualquier causa, incluidas reclamaciones de calidad, las cuales deberán tramitarse por el procedimiento de la Cláusula Décima Primera sin suspender la obligación de pago.

---

## CLÁUSULA CUARTA — MORA, INTERESES Y CONSECUENCIAS DEL INCUMPLIMIENTO DE PAGO

**4.1. Mora automática.** EL CLIENTE se constituirá en mora **por el solo vencimiento del plazo**, sin necesidad de requerimiento judicial o extrajudicial, conforme al artículo 1608 numeral 1.° del Código Civil, renunciando expresamente a los requerimientos de que trata el artículo 90 del Código General del Proceso.

**4.2. Intereses moratorios.** Las sumas en mora causarán **intereses moratorios a la tasa máxima legal permitida**, equivalente a una y media (1,5) veces el interés bancario corriente certificado por la Superintendencia Financiera de Colombia para la modalidad de crédito de consumo y ordinario, vigente al momento de la causación, liquidados **día a día** desde el vencimiento y hasta el pago total.

**4.3. Suspensión inmediata del servicio.** Transcurridos **cinco (5) días calendario** de mora, EL PRESTADOR podrá **suspender de inmediato y sin previo aviso** la totalidad de la ejecución, incluyendo entregas pendientes, accesos, soportes, mantenimientos y cualquier prestación en curso, **sin que ello constituya incumplimiento de su parte** ni genere indemnización, descuento o extensión de plazos a favor de EL CLIENTE. Los plazos de entrega quedarán suspendidos por el mismo término de la mora, más cinco (5) días hábiles de reprogramación.

**4.4. Cláusula aceleratoria.** La mora en el pago de **cualquiera** de las cuotas facultará a EL PRESTADOR para declarar **vencido y exigible el plazo de la totalidad** de las obligaciones pendientes, las que se harán exigibles de inmediato como una sola obligación.

**4.5. Retención de entregables y de derechos.** Mientras exista saldo pendiente, EL PRESTADOR retendrá la totalidad de los entregables, archivos fuente, códigos, accesos y credenciales, y **no operará la cesión de derechos** de que trata la Cláusula Novena. El uso, publicación, reproducción o explotación de material no pagado constituye **infracción a los derechos de autor** en los términos de la Ley 23 de 1982 y la Ley 1915 de 2018, y faculta a EL PRESTADOR para exigir su retiro inmediato y la indemnización correspondiente.

**4.6. Gastos de cobranza.** Serán de cargo exclusivo de EL CLIENTE los honorarios de abogado, gastos de cobranza prejudicial y judicial, costas, agencias en derecho, gastos de notificación y demás en que deba incurrir EL PRESTADOR para obtener el pago, los cuales se estiman desde ya en un **veinte por ciento (20%)** del valor adeudado, sin perjuicio de que se acredite un valor superior.

**4.7. Mora superior a treinta (30) días.** Constituye **causal de terminación unilateral inmediata** por incumplimiento grave, conforme a la Cláusula Décima, con la consiguiente exigibilidad de la cláusula penal.

---

## CLÁUSULA QUINTA — CLÁUSULA PENAL

**5.1.** Conforme al artículo 1592 del Código Civil, LAS PARTES pactan una **cláusula penal equivalente al treinta por ciento (30%)** del valor total del contrato, a cargo de la parte que incumpla cualquiera de las obligaciones aquí contraídas y a favor de la parte cumplida.

**5.2. Carácter no compensatorio.** De conformidad con el artículo 1600 del Código Civil, la pena aquí pactada **es acumulable** con el cumplimiento de la obligación principal, con los intereses moratorios y con la indemnización de perjuicios adicionales que se acrediten, sin que su cobro implique renuncia a exigir el cumplimiento de lo pactado.

**5.3. Exigibilidad.** La pena se causará por el solo hecho del incumplimiento, sin necesidad de declaración judicial previa ni de constitución en mora, y prestará **mérito ejecutivo** en los términos de la Cláusula Sexta.

---

## CLÁUSULA SEXTA — MÉRITO EJECUTIVO Y GARANTÍA DE PAGO

**6.1. Mérito ejecutivo.** El presente contrato, junto con las facturas, cuentas de cobro o estados de cuenta expedidos por EL PRESTADOR, **presta mérito ejecutivo** en los términos del artículo 422 del Código General del Proceso, sin necesidad de requerimiento previo, protesto ni reconocimiento de firma, los cuales EL CLIENTE renuncia expresamente.

**6.2. Liquidación unilateral.** EL PRESTADOR podrá liquidar unilateralmente el saldo adeudado mediante estado de cuenta suscrito por él, documento que se tendrá como líquido y exigible salvo prueba en contrario a cargo de EL CLIENTE.

---

## CLÁUSULA SÉPTIMA — OBLIGACIONES DEL CLIENTE

**7.1.** EL CLIENTE se obliga a:

a) Pagar oportuna e íntegramente el valor pactado, en las fechas y por el medio acordados.
b) Suministrar los Insumos del Cliente **completos y en un único envío**, dentro de los diez (10) días hábiles siguientes a la firma.
c) Designar **una única persona** como interlocutor autorizado para aprobar entregables y solicitar ajustes. Las instrucciones provenientes de terceros no vinculan a EL PRESTADOR.
d) Responder las solicitudes de aprobación o información dentro de **tres (3) días hábiles**.
e) Garantizar que cuenta con los derechos, licencias y autorizaciones sobre todo material que entregue.

**7.2. Aprobación tácita.** Si EL CLIENTE no formula observaciones por escrito dentro de los **tres (3) días hábiles** siguientes a la remisión de un entregable, este se entenderá **aprobado de forma definitiva e irrevocable**, se consumirá la ronda de ajustes correspondiente y se causará la cuota asociada.

**7.3. Mora del acreedor.** La demora de EL CLIENTE en entregar insumos, aprobar o pagar generará **extensión automática y proporcional** de todos los plazos, sin responsabilidad para EL PRESTADOR y sin derecho a descuento alguno.

**7.4. Abandono del proyecto.** Si EL CLIENTE permanece **quince (15) días calendario** sin responder comunicaciones o sin suministrar insumos indispensables, EL PRESTADOR podrá declarar el proyecto **en suspensión**. Transcurridos **treinta (30) días calendario** adicionales sin respuesta, el contrato se entenderá **terminado por causa imputable a EL CLIENTE**, quien perderá las sumas ya pagadas a título de indemnización y deberá pagar el valor de lo ejecutado.

${resCliente ? `**7.5. Responsabilidades específicas:**\n${resCliente}` : ''}

---

## CLÁUSULA OCTAVA — REVISIONES, CAMBIOS DE ALCANCE Y PLAZOS

**8.1. Rondas de ajustes.** Se incluyen **${detalle?.revisiones || 'una (1)'} ronda(s)** de ajustes por entregable. Cada ronda debe remitirse **consolidada en un único mensaje**; observaciones fraccionadas o remitidas en momentos distintos consumirán rondas independientes.

**8.2. Ajustes adicionales.** Toda ronda que exceda lo incluido se cobrará al **treinta por ciento (30%)** del valor mensual o del entregable, según corresponda, y **deberá pagarse por anticipado**.

**8.3. Cambios de alcance.** Toda modificación al numeral 2.2 requiere **otrosí escrito y firmado**, con su propio valor y plazo. **No se ejecutará ningún cambio de alcance sin otrosí firmado y sin pago anticipado**, aun cuando haya sido solicitado verbalmente, por WhatsApp o por correo.

**8.4. Plazos.** Fecha de inicio: **${c.fechaInicio || 'A convenir'}**. Fecha de entrega estimada: **${c.fechaEntregaEstimada || 'A convenir'}**. ${detalle?.tiemposEntrega ? `Condiciones de entrega: ${detalle.tiemposEntrega}` : ''} Los plazos se cuentan a partir del **último** de los siguientes hechos: (i) firma del contrato, (ii) acreditamiento del anticipo, (iii) recepción completa de los Insumos del Cliente.

---

## CLÁUSULA NOVENA — PROPIEDAD INTELECTUAL

**9.1. Reserva de derechos.** EL PRESTADOR conserva la **totalidad** de los derechos patrimoniales de autor sobre los entregables **hasta el pago íntegro** del valor del contrato. Hasta ese momento, EL CLIENTE solo tiene una licencia de revisión, no de uso ni de explotación.

**9.2. Cesión condicionada.** Acreditado el pago total, EL PRESTADOR cede a EL CLIENTE los derechos patrimoniales de reproducción, distribución, comunicación pública y transformación sobre los entregables finales, para el territorio de Colombia y por el término máximo legal. Los **derechos morales** son irrenunciables e intransferibles conforme al artículo 30 de la Ley 23 de 1982.

**9.3. Exclusiones de la cesión.** **No se ceden** y permanecen en cabeza de EL PRESTADOR: metodologías, plantillas, frameworks, componentes reutilizables, know-how, código base, prompts, flujos de trabajo y herramientas propias, sobre los cuales EL CLIENTE recibe únicamente una licencia de uso no exclusiva e intransferible para el proyecto contratado.

**9.4. Portafolio.** EL PRESTADOR podrá exhibir los trabajos en su portafolio, redes sociales y material promocional, e identificar a EL CLIENTE como tal, salvo oposición escrita manifestada antes del inicio de la ejecución.

---

## CLÁUSULA DÉCIMA — TERMINACIÓN

**10.1. Causales de terminación:**

a) Mutuo acuerdo escrito.
b) Vencimiento del plazo y cumplimiento del objeto.
c) **Incumplimiento grave**, entendiéndose por tal: mora superior a treinta (30) días, abandono del proyecto (num. 7.4), suministro de información falsa, uso no autorizado de material no pagado, o violación de la confidencialidad.
d) Fuerza mayor o caso fortuito debidamente acreditado que impida la ejecución por más de sesenta (60) días.

**10.2. Terminación por incumplimiento de EL CLIENTE.** EL PRESTADOR podrá dar por terminado el contrato mediante **simple comunicación escrita**, sin necesidad de declaración judicial, quedando EL CLIENTE obligado a pagar: **(i)** el valor de lo ejecutado, **(ii)** la totalidad de las cuotas causadas, **(iii)** los intereses moratorios, **(iv)** la cláusula penal del 30%, y **(v)** los gastos de cobranza.

**10.3. Terminación unilateral por EL CLIENTE (desistimiento).** EL CLIENTE podrá desistir del contrato con preaviso escrito de **treinta (30) días calendario**, pagando: el valor de lo ejecutado y aprobado, la totalidad de la cuota del período en curso, y una **penalidad por desistimiento del treinta por ciento (30%)** del saldo no ejecutado. **No habrá lugar a reembolso** de sumas ya pagadas.

**10.4. Efectos.** Terminado el contrato por causa imputable a EL CLIENTE, **cesa toda cesión de derechos** y EL CLIENTE deberá retirar de circulación, dentro de los cinco (5) días hábiles siguientes, todo material elaborado por EL PRESTADOR que no se encuentre íntegramente pagado.

**10.5. Supervivencia.** Las Cláusulas Cuarta, Quinta, Sexta, Novena, Décima Primera, Décima Segunda y Décima Tercera **sobreviven** a la terminación del contrato por cualquier causa.

---

## CLÁUSULA DÉCIMA PRIMERA — RESPONSABILIDAD, GARANTÍA Y LÍMITES

**11.1. Obligación de medio.** Las obligaciones de EL PRESTADOR son de **medio y no de resultado** en todo lo relativo a desempeño comercial. EL PRESTADOR **no garantiza** ventas, alcance, engagement, posicionamiento, conversiones, seguidores ni resultado económico alguno, por depender de factores ajenos a su control.

**11.2. Garantía técnica.** EL PRESTADOR garantiza por **treinta (30) días calendario** desde la entrega final la corrección de defectos de ejecución imputables a él, los cuales subsanará sin costo dentro de los diez (10) días hábiles siguientes a la notificación escrita.

**11.3. Exclusiones de garantía.** No cubre: cambios solicitados con posterioridad a la aprobación; daños por modificaciones no autorizadas o hechas por terceros; fallas de hosting, dominio, plataformas o servicios de terceros; cambios en políticas o algoritmos de redes sociales; ni uso indebido de los entregables.

**11.4. Límite de responsabilidad.** La responsabilidad total y acumulada de EL PRESTADOR, por cualquier causa y bajo cualquier teoría jurídica, **no excederá el valor efectivamente pagado** por EL CLIENTE en los tres (3) meses anteriores al hecho generador. EL PRESTADOR **no responderá** en ningún caso por lucro cesante, daño emergente indirecto, pérdida de datos, pérdida de oportunidad, daño reputacional ni perjuicios consecuenciales.

**11.5. Copias de seguridad.** Es carga exclusiva de EL CLIENTE conservar copias de los entregables. EL PRESTADOR conservará los archivos por un máximo de **noventa (90) días** posteriores a la entrega final, vencidos los cuales podrá eliminarlos sin responsabilidad.

---

## CLÁUSULA DÉCIMA SEGUNDA — CONFIDENCIALIDAD Y DATOS PERSONALES

**12.1.** LAS PARTES mantendrán estricta reserva sobre toda información técnica, comercial, financiera y estratégica conocida con ocasión del contrato, obligación vigente durante su ejecución y por **tres (3) años** posteriores a su terminación.

**12.2. Sanción.** La violación de esta cláusula dará lugar a la cláusula penal de la Cláusula Quinta, sin perjuicio de las acciones civiles y penales que correspondan.

**12.3. Tratamiento de datos.** LAS PARTES cumplirán la Ley 1581 de 2012 y el Decreto 1074 de 2015. EL CLIENTE declara que cuenta con las autorizaciones de los titulares de los datos personales que suministre y **mantendrá indemne** a EL PRESTADOR ante cualquier reclamación o investigación de la Superintendencia de Industria y Comercio derivada de dichos datos.

---

## CLÁUSULA DÉCIMA TERCERA — INDEPENDENCIA Y NO CONTRATACIÓN

**13.1. Ausencia de vínculo laboral.** EL PRESTADOR actúa con **plena autonomía técnica, administrativa y directiva**, con sus propios medios y personal. El presente contrato **no genera relación laboral** alguna entre LAS PARTES ni con el personal que EL PRESTADOR vincule, conforme al artículo 34 del Código Sustantivo del Trabajo.

**13.2. No exclusividad.** Nada en este contrato impide a EL PRESTADOR prestar servicios a terceros, incluidos competidores de EL CLIENTE, salvo pacto de exclusividad expreso y remunerado.

**13.3. No contratación de personal (non-solicitation).** Durante la vigencia y por **doce (12) meses** siguientes, EL CLIENTE se abstendrá de contratar, directa o indirectamente, al personal o colaboradores de EL PRESTADOR que hayan participado en el proyecto. El incumplimiento generará una sanción equivalente a **seis (6) veces** el valor mensual del contrato.

**13.4. Cesión.** EL CLIENTE **no podrá ceder** su posición contractual sin autorización escrita de EL PRESTADOR. EL PRESTADOR podrá subcontratar total o parcialmente, conservando la responsabilidad frente a EL CLIENTE.

---

## CLÁUSULA DÉCIMA CUARTA — LEY APLICABLE, CONTROVERSIAS Y DOMICILIO

**14.1.** El contrato se rige por las leyes de la República de Colombia.

**14.2. Etapa de arreglo directo.** Toda controversia se intentará resolver mediante negociación directa por un término máximo de **diez (10) días hábiles**.

**14.3. Conciliación.** Fracasada la etapa anterior, LAS PARTES acudirán a **conciliación extrajudicial en derecho** ante un centro de conciliación legalmente autorizado en la ciudad de Bogotá D.C.

**14.4. Jurisdicción.** Agotado lo anterior, LAS PARTES se someten a la **jurisdicción ordinaria de los jueces de Bogotá D.C.**, renunciando expresamente a cualquier otro fuero.

**14.5. Excepción.** Lo anterior **no aplica al cobro ejecutivo** de las obligaciones dinerarias, el cual EL PRESTADOR podrá iniciar de forma directa e inmediata sin agotar los requisitos de los numerales 14.2 y 14.3.

**14.6. Domicilio contractual.** Para todos los efectos, se fija como domicilio contractual la ciudad de **Bogotá D.C.**

---

## CLÁUSULA DÉCIMA QUINTA — NOTIFICACIONES Y FIRMA ELECTRÓNICA

**15.1. Canales.** Las notificaciones se surtirán a los correos electrónicos y números de WhatsApp indicados en el encabezado. LAS PARTES reconocen expresamente el **valor probatorio y vinculante** de las comunicaciones por correo electrónico y mensajería instantánea, conforme a la Ley 527 de 1999.

**15.2. Presunción de recibo.** Toda comunicación se entenderá recibida **al día hábil siguiente** de su envío, sin que la falta de lectura, el bloqueo del remitente o el cambio de canal desvirtúen su eficacia.

**15.3. Firma electrónica.** LAS PARTES aceptan la validez de la firma electrónica, digital o manuscrita digitalizada, así como la ejecución del contrato en copias o contrapartes, con el mismo valor del original.

---

## CLÁUSULA DÉCIMA SEXTA — GENERALIDADES

a) **Acuerdo íntegro.** Este contrato constituye el acuerdo completo y sustituye toda propuesta, cotización, correo o conversación previa.
b) **Modificaciones.** Solo mediante otrosí escrito y firmado. Ninguna tolerancia, silencio o práctica reiterada constituye modificación tácita.
c) **No renuncia.** La abstención de ejercer un derecho no implica renuncia al mismo ni a su ejercicio posterior.
d) **Divisibilidad.** La nulidad de una cláusula no afecta la validez de las restantes.
e) **Capacidad.** LAS PARTES declaran ser mayores de edad, en pleno uso de sus facultades y con capacidad legal para obligarse.
f) **Encabezados.** Los títulos son meramente indicativos y no limitan el alcance de las cláusulas.

---

${notas ? `## NOTAS OPERATIVAS DEL SERVICIO\n\n${notas}\n\n---\n` : ''}
## FIRMAS

En señal de conformidad, LAS PARTES suscriben el presente contrato en la ciudad de Bogotá D.C., a los ${dia} días del mes de ${mes} de ${anio}.

<br>

| **EL PRESTADOR** | **EL CLIENTE** |
|---|---|
| | |
| _________________________ | _________________________ |
| **${c.prestador.nombre}** | **${c.cliente.nombre}** |
| C.C. ${c.prestador.cedula} | C.C./NIT ${c.cliente.nitCedula} |
| ${c.prestador.empresa} | |
| ${c.prestador.email} | ${c.cliente.email} |
`.trim();
};

function numeroALetras(numero: number): string {
  const unidades = ['', 'UN', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
  const especiales = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISEIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE'];
  const decenas = ['', 'DIEZ', 'VEINTE', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
  const centenas = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];

  if (numero === 0) return 'CERO';
  if (numero === 100) return 'CIEN';

  let resultado = '';
  const miles = Math.floor(numero / 1000);
  const resto = numero % 1000;

  if (miles === 1) resultado += 'MIL ';
  else if (miles > 1) resultado += `${unidades[miles]} MIL `;

  if (resto > 0) {
    const c = Math.floor(resto / 100);
    const d = Math.floor((resto % 100) / 10);
    const u = resto % 10;

    if (c > 0) resultado += centenas[c] + ' ';
    if (d === 1 && u > 0) {
      resultado += especiales[u] + ' ';
    } else {
      if (d > 0) resultado += decenas[d] + (u > 0 ? ' Y ' : ' ');
      if (u > 0) resultado += unidades[u] + ' ';
    }
  }

  return resultado.trim();
}
