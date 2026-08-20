import { Contrato } from '../types/admin';

/* ═══════════════════════════════════════════
   TIPOS DE ALERTA
   ═══════════════════════════════════════════ */
export type NivelAlerta = 'critica' | 'advertencia' | 'info';

export interface AlertaContrato {
  id: string;
  nivel: NivelAlerta;
  categoria: string;
  titulo: string;
  mensaje: string;
  accion?: string;
  clause?: string;
  bloquea?: boolean;
}

/* ═══════════════════════════════════════════
   1. VALIDACIONES AL CREAR/EDITAR CONTRATO
   ═══════════════════════════════════════════ */
export const validarAntesDeFirmar = (c: Partial<Contrato>): AlertaContrato[] => {
  const alertas: AlertaContrato[] = [];

  // 1.1 Verificar datos del cliente
  if (!c.cliente?.nombre?.trim()) {
    alertas.push({
      id: 'cli-nombre',
      nivel: 'critica',
      categoria: 'Cliente',
      titulo: 'Falta nombre del cliente',
      mensaje: 'El contrato debe tener un nombre claro del contratante.',
      accion: 'Completa el nombre completo del cliente antes de enviar a firma.',
      bloquea: true,
    });
  }

  if (!c.cliente?.nitCedula?.trim()) {
    alertas.push({
      id: 'cli-nit',
      nivel: 'critica',
      categoria: 'Cliente',
      titulo: 'Falta NIT/Cédula del cliente',
      mensaje: 'Sin identificación no hay sujeto obligations. El contrato es nulo.',
      accion: 'Pide el documento de identidad. Si es empresa, verifica Cámara de Comercio.',
      bloquea: true,
    });
  }

  // 1.2 Detectar persona natural vs empresa
  const nitCedula = c.cliente?.nitCedula || '';
  const esEmpresa = nitCedula.length > 10 || nitCedula.includes('.');
  if (!esEmpresa && nitCedula) {
    alertas.push({
      id: 'cli-natural',
      nivel: 'advertencia',
      categoria: 'Cliente',
      titulo: 'Cliente persona natural detectado',
      mensaje: 'Si actúa como consumidor final (no comerciante), aplica Ley 1480 de 2011. Algunas cláusulas pueden ser declaradas abusivas.',
      accion: 'Verifica si el cliente es comerciante/emprendedor. Si es consumidor doméstico, usa la versión LIGERA del contrato.',
      clause: 'Aplicable: Art. 42-53 Ley 1480 — cláusulas abusivas',
    });
  }

  // 1.3 Verificar que tenga email
  if (!c.cliente?.email?.trim()) {
    alertas.push({
      id: 'cli-email',
      nivel: 'critica',
      categoria: 'Cliente',
      titulo: 'Falta email del cliente',
      mensaje: 'El email es obligatorio para notificaciones (Cláusula 15) y para el Portal de Cliente.',
      accion: 'El email se usa para: firma electrónica, envío de contrato, notificaciones de mora, acceso al portal.',
      bloquea: true,
    });
  }

  // 1.4 Verificar teléfono
  if (!c.cliente?.telefono?.trim()) {
    alertas.push({
      id: 'cli-phone',
      nivel: 'advertencia',
      categoria: 'Cliente',
      titulo: 'Falta teléfono del cliente',
      mensaje: 'Sin teléfono no puedes enviar recordatorios por WhatsApp ni generar enlaces de pago.',
      accion: 'Aunque no es obligatorio, sin teléfono pierdes el canal de WhatsApp para cobros.',
    });
  }

  // 1.5 Verificar servicio
  if (!c.servicio?.tipo?.trim()) {
    alertas.push({
      id: 'serv-tipo',
      nivel: 'critica',
      categoria: 'Servicio',
      titulo: 'No hay servicio seleccionado',
      mensaje: 'El contrato debe especificar el objeto (Cláusula 2). Sin servicio no hay alcance.',
      bloquea: true,
    });
  }

  // 1.6 Verificar precio
  if (!c.servicio?.precioTotal || c.servicio.precioTotal <= 0) {
    alertas.push({
      id: 'serv-precio',
      nivel: 'critica',
      categoria: 'Servicio',
      titulo: 'Precio no válido',
      mensaje: 'El precio debe ser mayor a cero. Sin valor no hay obligación de pago.',
      bloquea: true,
    });
  }

  // 1.7 Verificar que tenga plan de pagos
  if (!c.pago?.cuotas || c.pago.cuotas.length === 0) {
    alertas.push({
      id: 'pago-sin-cuotas',
      nivel: 'critica',
      categoria: 'Pago',
      titulo: 'Sin plan de pagos definido',
      mensaje: 'No hay cuotas configuradas. La Cláusula 3 exige un plan de pagos.',
      accion: 'Selecciona una forma de pago para generar las cuotas automáticamente.',
      bloquea: true,
    });
  }

  // 1.8 Verificar fechas de cuotas
  const cuotasSinFecha = c.pago?.cuotas?.filter(cuota => !cuota.fecha) || [];
  if (cuotasSinFecha.length > 0 && c.pago?.cuotas && c.pago.cuotas.length > 1) {
    alertas.push({
      id: 'pago-fechas',
      nivel: 'advertencia',
      categoria: 'Pago',
      titulo: `${cuotasSinFecha.length} cuota(s) sin fecha límite`,
      mensaje: 'Sin fecha no puedes calcular mora ni generar alertas de cobro.',
      accion: 'Asigna fecha a cada cuota para que el sistema pueda rastrear vencimientos.',
    });
  }

  // 1.9 Verificar fechas del proyecto
  if (!c.fechaInicio) {
    alertas.push({
      id: 'fecha-inicio',
      nivel: 'advertencia',
      categoria: 'Plazos',
      titulo: 'Sin fecha de inicio',
      mensaje: 'La Cláusula 8 exige fecha de inicio para contar plazos.',
    });
  }

  if (!c.fechaEntregaEstimada) {
    alertas.push({
      id: 'fecha-entrega',
      nivel: 'advertencia',
      categoria: 'Plazos',
      titulo: 'Sin fecha de entrega estimada',
      mensaje: 'Sin fecha de entrega no puedes calcular días restantes ni generar alertas de deadline.',
      accion: 'Define la fecha para activar el seguimiento automático.',
    });
  }

  // 1.10 Verificar que fecha entrega > fecha inicio
  if (c.fechaInicio && c.fechaEntregaEstimada) {
    if (new Date(c.fechaEntregaEstimada) <= new Date(c.fechaInicio)) {
      alertas.push({
        id: 'fecha-orden',
        nivel: 'critica',
        categoria: 'Plazos',
        titulo: 'Fecha de entrega anterior a fecha de inicio',
        mensaje: 'La fecha de entrega debe ser posterior al inicio.',
        bloquea: true,
      });
    }
  }

  // 1.11 Descuento sin justificación
  if (c.pago?.descuentoAplicado && c.pago.descuentoAplicado > 0 && c.servicio?.precioTotal) {
    const porcentaje = (c.pago.descuentoAplicado / c.servicio.precioTotal) * 100;
    if (porcentaje > 15) {
      alertas.push({
        id: 'pago-descuento',
        nivel: 'advertencia',
        categoria: 'Pago',
        titulo: `Descuento del ${porcentaje.toFixed(0)}% detectado`,
        mensaje: 'Descuentos mayores al 15% reducen significativamente tu margen y pueden generar problemas fiscales.',
        accion: 'Verifica que el descuento sea intencional y esté soportado.',
      });
    }
  }

  return alertas;
};

/* ═══════════════════════════════════════════
   2. ALERTAS DURANTE LA GESTIÓN DEL CONTRATO
   ═══════════════════════════════════════════ */
export const getAlertasEnVida = (c: Contrato): AlertaContrato[] => {
  const alertas: AlertaContrato[] = [];
  const hoy = new Date().toISOString().split('T')[0];
  const hoyDate = new Date(hoy);

  // 2.1 CUOTAS EN MORA
  const cuotasMora = c.pago.cuotas.filter(
    cuota => cuota.estado === 'pendiente' && cuota.fecha && cuota.fecha < hoy
  );

  cuotasMora.forEach((cuota, i) => {
    const idx = c.pago.cuotas.indexOf(cuota);
    const diasMora = Math.floor((hoyDate.getTime() - new Date(cuota.fecha).getTime()) / 86400000);

    if (diasMora > 30) {
      alertas.push({
        id: `mora-critica-${idx}`,
        nivel: 'critica',
        categoria: 'Cobro',
        titulo: `Cuota ${idx + 1} con ${diasMora} días de mora`,
        mensaje: `La cuota de $${cuota.monto.toLocaleString('es-CO')} venció el ${cuota.fecha}. Mora > 30 días = causal de terminación unilateral (Cláusula 4.7).`,
        accion: 'Puedes declarar el contrato terminado y exigir penalidad del 30% + intereses. La cuota es exigible inmediatamente.',
        clause: 'Cláusula Cuarta — Mora > 30 días',
      });
    } else if (diasMora > 5) {
      alertas.push({
        id: `mora-suspension-${idx}`,
        nivel: 'critica',
        categoria: 'Cobro',
        titulo: `Cuota ${idx + 1} — Suspensión disponible`,
        mensaje: `Mora de ${diasMora} días. Puedes suspender el servicio inmediatamente (Cláusula 4.3). Los plazos se congelan.`,
        accion: 'Suspender servicio: el cliente no puede reclamar entrega mientras adeuda.',
        clause: 'Cláusula Cuarta — Suspensión a 5 días',
      });
    } else if (diasMora > 0) {
      alertas.push({
        id: `mora-intereses-${idx}`,
        nivel: 'advertencia',
        categoria: 'Cobro',
        titulo: `Cuota ${idx + 1} — Moratoria activa`,
        mensaje: `${diasMora} días de mora. Ya causas intereses al 1.5× tasa bancaria. Suspensión a los 5 días.`,
        accion: 'Envía recordatorio formal. Si no paga en 2 días más, suspende.',
        clause: 'Cláusula Cuarta — Intereses moratorios',
      });
    }
  });

  // 2.2 CLÁUSULA ACELERATORIA
  if (cuotasMora.length > 1) {
    const totalAdeudado = cuotasMora.reduce((s, cuota) => s + cuota.monto, 0);
    alertas.push({
      id: 'aceleratoria',
      nivel: 'critica',
      categoria: 'Cobro',
      titulo: 'Cláusula aceleratoria disponible',
      mensaje: `${cuotasMora.length} cuotas en mora = $${totalAdeudado.toLocaleString('es-CO')} exigible inmediatamente. Puedes declarar vencido TODO el saldo.`,
      accion: 'Aplica Cláusula 4.4: todas las cuotas pendientes se vuelven exigibles de golpe.',
      clause: 'Cláusula Cuarta — Aceleratoria',
    });
  }

  // 2.3 PENALIDAD DEL 30%
  const cuotasMoraGrave = cuotasMora.filter(cuota => {
    const dias = Math.floor((hoyDate.getTime() - new Date(cuota.fecha).getTime()) / 86400000);
    return dias > 30;
  });
  if (cuotasMoraGrave.length > 0 && c.estado !== 'cancelado') {
    alertas.push({
      id: 'penalidad-30',
      nivel: 'critica',
      categoria: 'Penalidad',
      titulo: 'Penalidad del 30% causada',
      mensaje: `Mora > 30 días en ${cuotasMoraGrave.length} cuota(s). La penalidad del 30% del valor total ($${Math.round(c.servicio.precioTotal * 0.3).toLocaleString('es-CO')}) ya está causada.`,
      accion: 'Cobra: valor total pendiente + 30% penalidad + intereses + gastos de cobranza (20%).',
      clause: 'Cláusula Quinta — Penalidad acumulable',
    });
  }

  // 2.4 ENTREGAS VENCIDAS
  if (c.fechaEntregaEstimada && c.estado !== 'completado' && c.estado !== 'cancelado') {
    const diasEntrega = Math.floor((hoyDate.getTime() - new Date(c.fechaEntregaEstimada).getTime()) / 86400000);
    if (diasEntrega > 0) {
      alertas.push({
        id: 'entrega-vencida',
        nivel: 'advertencia',
        categoria: 'Entrega',
        titulo: `Entrega vencida hace ${diasEntrega} días`,
        mensaje: `La fecha de entrega era ${c.fechaEntregaEstimada}. El cliente puede invocar la excepción de contrato no cumplido (art. 1609 CC) para no pagar.`,
        accion: 'Documenta la causa del retraso. Si es por cambio de alcance, emite otrosí. Si es por el cliente, guarda prueba.',
        clause: 'Art. 1609 Código Civil — Excepción de contrato no cumplido',
      });
    } else if (diasEntrega >= -3 && diasEntrega < 0) {
      alertas.push({
        id: 'entrega-proxima',
        nivel: 'info',
        categoria: 'Entrega',
        titulo: `Entrega en ${Math.abs(diasEntrega)} días`,
        mensaje: `Fecha límite: ${c.fechaEntregaEstimada}. Verifica que las tareas estén al día.`,
        accion: 'Revisa el progreso de tareas pendientes.',
      });
    }
  }

  // 2.5 TAREAS SIN ENVIAR CORREO (sin prueba de entrega)
  const tareasEntregables = c.tareas.filter(t => t.entregable && t.estado === 'entregada');
  const tareasSinEnvio = tareasEntregables.filter(t => !t.envioCorreo);
  if (tareasSinEnvio.length > 0) {
    alertas.push({
      id: 'tareas-sin-prueba',
      nivel: 'advertencia',
      categoria: 'Prueba',
      titulo: `${tareasSinEnvio.length} entrega(s) sin envío por correo`,
      mensaje: 'Si no enviaste el entregable por correo, no tienes prueba de cuándo lo entregaste. Sin prueba, la aprobación tácita no aplica.',
      accion: 'Envía cada entregable por correo con el texto: "Adjunto entregable X. Cuentas con 3 días hábiles para observaciones (Cláusula 7.2)."',
      clause: 'Cláusula Séptima — Aprobación tácita',
    });
  }

  // 2.6 RECORDATORIOS ENVIADOS HOY (no重复)
  const notificacionesHoy = c.pago.cuotas.filter(
    cuota => cuota.ultimaNotificacionMora === hoy
  ).length;
  if (notificacionesHoy > 0) {
    alertas.push({
      id: 'notif-duplicada',
      nivel: 'info',
      categoria: 'Notificaciones',
      titulo: `${notificacionesHoy} notificación(es) enviada(s) hoy`,
      mensaje: 'Ya se enviaron recordatorios hoy. Evita enviar más de 1 notificación por día (Ley 2300 de 2023).',
      clause: 'Ley 2300 de 2023 — Frecuencia de contacto para cobro',
    });
  }

  // 2.7 PROGRESO DEL PROYECTO
  const totalTareas = c.tareas.length;
  const completadas = c.tareas.filter(t => t.estado === 'completada' || t.estado === 'entregada').length;
  if (totalTareas > 0 && completadas === totalTareas && c.estado === 'en_progreso') {
    alertas.push({
      id: 'proyecto-completo',
      nivel: 'info',
      categoria: 'Proyecto',
      titulo: 'Todas las tareas completadas',
      mensaje: 'El proyecto está listo para marcarse como completado. Verifica que todas las cuotas estén pagadas antes de cambiar el estado.',
      accion: 'Antes de marcar completado: confirma pagos y entrega final.',
    });
  }

  // 2.8 DESCUENTO CONDICIONADO
  if (c.pago.descuentoAplicado > 0 && cuotasMora.length > 0) {
    alertas.push({
      id: 'descuento-perdido',
      nivel: 'advertencia',
      categoria: 'Pago',
      titulo: 'Descuento en riesgo',
      mensaje: `El descuento de $${c.pago.descuentoAplicado.toLocaleString('es-CO')} está sujeto a condición resolutoria. Mora > 5 días = descuento revocado automáticamente.`,
      accion: 'Si la mora supera 5 días, el descuento se reincorpora al saldo.',
      clause: 'Cláusula Tercera — Descuento condicionado',
    });
  }

  // 2.9 ABANDONO DEL PROYECTO
  const ultimaActividad = c.tareas.length > 0
    ? c.tareas.reduce((max, t) => {
        const fecha = t.fechaCompletada || t.fechaEntrega || '';
        return fecha > max ? fecha : max;
      }, '')
    : c.fechaCreacion;

  if (ultimaActividad) {
    const diasSinActividad = Math.floor(
      (hoyDate.getTime() - new Date(ultimaActividad).getTime()) / 86400000
    );
    if (diasSinActividad >= 15 && c.estado === 'en_progreso') {
      alertas.push({
        id: 'abandono-15',
        nivel: 'advertencia',
        categoria: 'Proyecto',
        titulo: `Posible abandono: ${diasSinActividad} días sin actividad`,
        mensaje: 'Si el cliente no responde 15 días, puedes declarar suspensión. A los 30 días, terminación por abandono.',
        accion: 'Envía comunicación formal. Guarda registro de intento de contacto.',
        clause: 'Cláusula Séptima — Abandono del proyecto',
      });
    }
  }

  return alertas;
};

/* ═══════════════════════════════════════════
   3. ALERTAS PARA EL COBRO (LEY 2300)
   ═══════════════════════════════════════════ */
export const getAlertasCobro = (c: Contrato): AlertaContrato[] => {
  const alertas: AlertaContrato[] = [];
  const hoy = new Date().toISOString().split('T')[0];

  // 3.1 Frecuencia de contacto (Ley 2300)
  const notifHoy = c.pago.cuotas.filter(
    cuota => cuota.ultimaNotificacionMora === hoy
  ).length;

  if (notifHoy >= 2) {
    alertas.push({
      id: 'ley2300-frecuencia',
      nivel: 'critica',
      categoria: 'Legal',
      titulo: 'Límite de contacto (Ley 2300)',
      mensaje: `Ya enviaste ${notifHoy} notificaciones hoy. La Ley 2300 de 2023 limita la frecuencia de contacto para cobro de deudas.`,
      accion: 'No envíes más notificaciones hoy. Espera al menos 1 día entre contactos.',
      clause: 'Ley 2300 de 2023 — Frecuencia de cobro',
    });
  }

  // 3.2 Horario de contacto
  const hora = new Date().getHours();
  if (hora < 8 || hora >= 20) {
    alertas.push({
      id: 'ley2300-horario',
      nivel: 'advertencia',
      categoria: 'Legal',
      titulo: 'Horario de contacto restringido',
      mensaje: `Son las ${hora}:00. La Ley 2300 restringe contactos fuera de horario laboral (8am-8pm).`,
      accion: 'Envía el recordatorio en horario hábil.',
      clause: 'Ley 2300 de 2023 — Horarios de contacto',
    });
  }

  // 3.3 No exponer públicamente
  const totalMora = c.pago.cuotas.filter(
    cuota => cuota.estado === 'pendiente' && cuota.fecha && cuota.fecha < hoy
  ).length;

  if (totalMora > 0) {
    alertas.push({
      id: 'no-exponer',
      nivel: 'info',
      categoria: 'Legal',
      titulo: 'No expongas al cliente',
      mensaje: 'Nunca menciones al cliente en redes sociales, listas públicas o grupos de WhatsApp. Eso constituye injuria y difamación.',
      accion: 'Todo el cobro es privado. Usa solo los canales directos: correo, WhatsApp personal, llamada.',
    });
  }

  // 3.4 Datacrédito: aviso previo
  if (c.estado === 'cancelado' || totalMora > 30) {
    alertas.push({
      id: 'datacrédito-aviso',
      nivel: 'advertencia',
      categoria: 'Legal',
      titulo: 'Reporte a centrales de riesgo',
      mensaje: 'Si vas a reportar a Datacrédito, necesitas avisar al deudor con 20 días calendario de anticipación (Ley 1266).',
      accion: 'Envía aviso escrito por correo. Guarda el soporte. Espera 20 días antes de reportar.',
      clause: 'Ley 1266 de 2008 — Aviso previo Datacrédito',
    });
  }

  return alertas;
};

/* ═══════════════════════════════════════════
   4. TEXTO PARA ENVÍO DE ENTREGABLES (PRUEBA)
   ═══════════════════════════════════════════ */
export const getTextoEntregable = (contrato: Contrato, nombreEntregable: string): string => {
  return `Estimado/a ${contrato.cliente.nombre}:

Adjunto "${nombreEntregable}" dentro del alcance del contrato ${contrato.numeroContrato}.

Conforme a la Cláusula Séptima, numeral 7.2, cuenta con TRES (3) días hábiles para formular observaciones por escrito. Si no recibe respuesta en dicho plazo, el entregable se entenderá APROBADO DEFINITIVAMENTE (aprobación tácita).

Quedo atento/a a sus comentarios.

Cordialmente,
${contrato.prestador.empresa}
${contrato.prestador.email}`;
};

/* ═══════════════════════════════════════════
   5. TEXTO PARA RECORDATORIO DE COBRO (FORMAL)
   ═══════════════════════════════════════════ */
export const getTextoRecordatorioCobro = (
  contrato: Contrato,
  cuotaIndex: number,
  diasMora: number
): string => {
  const cuota = contrato.pago.cuotas[cuotaIndex];
  return `Estimado/a ${contrato.cliente.nombre}:

Por medio de la presente, me permito informarle que la cuota No. ${cuotaIndex + 1} por valor de $${cuota.monto.toLocaleString('es-CO')} COP, con fecha límite de pago el ${cuota.fecha}, se encuentra en MORA desde hace ${diasMora} día(s).

De conformidad con la Cláusula Cuarta del contrato ${contrato.numeroContrato}:
• Ya causan intereses moratorios a la tasa legal vigente.
${diasMora >= 5 ? '• PUEDE SUSPENDERSE el servicio de forma inmediata (Cláusula 4.3).' : ''}
${diasMora >= 30 ? '• Se CONFIGURA la causal de terminación unilateral (Cláusula 4.7).' : ''}

Solicito el pago a la brevedad para evitar las consecuencias descritas.

Atentamente,
${contrato.prestador.empresa}
${contrato.prestador.email}`;
};

/* ═══════════════════════════════════════════
   6. UTILIDADES
   ═══════════════════════════════════════════ */
export const getResumenAlertas = (alertas: AlertaContrato[]): {
  criticas: number;
  advertencias: number;
  info: number;
} => {
  return {
    criticas: alertas.filter(a => a.nivel === 'critica').length,
    advertencias: alertas.filter(a => a.nivel === 'advertencia').length,
    info: alertas.filter(a => a.nivel === 'info').length,
  };
};

export const getDiasMora = (fechaVencimiento: string): number => {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const vencimiento = new Date(fechaVencimiento);
  vencimiento.setHours(0, 0, 0, 0);
  return Math.floor((hoy.getTime() - vencimiento.getTime()) / 86400000);
};
