export const exportarCSV = (datos: Record<string, any>[], nombreArchivo: string): void => {
  if (datos.length === 0) {
    alert('No hay datos para exportar');
    return;
  }

  const headers = Object.keys(datos[0]);
  const filas = datos.map(fila => 
    headers.map(header => {
      const valor = fila[header];
      if (typeof valor === 'string' && (valor.includes(',') || valor.includes('"') || valor.includes('\n'))) {
        return `"${valor.replace(/"/g, '""')}"`;
      }
      return valor ?? '';
    }).join(',')
  );

  const csv = [headers.join(','), ...filas].join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${nombreArchivo}_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportarContactosCSV = (contactos: any[]): void => {
  const datos = contactos.map(c => ({
    Nombre: c.nombre || '',
    Email: c.email || '',
    Telefono: c.telefono || '',
    Empresa: c.empresa || '',
    Servicio: c.servicio || '',
    Mensaje: c.mensaje || '',
    Fecha: c.creadoEn ? new Date(c.creadoEn).toLocaleDateString('es-CO') : '',
    Leido: c.leido ? 'Sí' : 'No',
    Respondido: c.respondido ? 'Sí' : 'No',
  }));
  exportarCSV(datos, 'contactos_plago');
};

export const exportarContratosCSV = (contratos: any[]): void => {
  const datos = contratos.map(c => ({
    'N° Contrato': c.numeroContrato || '',
    Cliente: c.cliente?.nombre || '',
    'NIT/Cédula': c.cliente?.nitCedula || '',
    Email: c.cliente?.email || '',
    Teléfono: c.cliente?.telefono || '',
    Servicio: c.servicio?.tipo || '',
    Plan: c.servicio?.plan || '',
    'Valor': c.servicio?.precioTotal || 0,
    Estado: c.estado || '',
    'Fecha Inicio': c.fechaInicio || '',
    'Fecha Entrega': c.fechaEntregaEstimada || '',
    'Tareas Totales': c.tareas?.length || 0,
    'Tareas Completadas': c.tareas?.filter((t: any) => t.estado === 'entregada').length || 0,
    'Fecha Creación': c.fechaCreacion ? new Date(c.fechaCreacion).toLocaleDateString('es-CO') : '',
  }));
  exportarCSV(datos, 'contratos_plago');
};
