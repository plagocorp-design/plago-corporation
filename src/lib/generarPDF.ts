import { jsPDF } from 'jspdf';
import { Contrato } from '../types/admin';
import { generarContenidoContrato } from '../data/plantilla-contrato';

export const generarPDFContrato = (contrato: Contrato): void => {
  const version = (contrato as any).versionContrato || 'blindada';
  const contenido = generarContenidoContrato(contrato, version);
  const lineas = contenido.split('\n');
  
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginLeft = 20;
  const marginRight = 20;
  const maxWidth = pageWidth - marginLeft - marginRight;
  let y = 25;

  const checkPage = (needed: number) => {
    if (y + needed > pageHeight - 25) {
      doc.addPage();
      y = 25;
    }
  };

  const drawSeparator = () => {
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.3);
    doc.line(marginLeft, y, pageWidth - marginRight, y);
    y += 5;
  };

  lineas.forEach((linea) => {
    const trimmed = linea.trim();

    // Separador visual
    if (trimmed.startsWith('─')) {
      checkPage(6);
      drawSeparator();
      return;
    }

    // Línea vacía
    if (trimmed === '') {
      y += 2.5;
      return;
    }

    // Título principal
    if (trimmed === 'CONTRATO DE PRESTACIÓN DE SERVICIOS DE DESARROLLO DIGITAL') {
      checkPage(20);
      doc.setFontSize(15);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 30, 30);
      doc.text(trimmed, pageWidth / 2, y, { align: 'center', maxWidth });
      y += 10;
      return;
    }

    // Número de contrato
    if (trimmed.startsWith('No. ')) {
      checkPage(8);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 100, 100);
      doc.text(trimmed, pageWidth / 2, y, { align: 'center' });
      y += 6;
      return;
    }

    // Títulos de cláusulas
    if (trimmed.startsWith('CLÁUSULA') || trimmed === 'FIRMAS' || trimmed === 'NOTAS IMPORTANTES') {
      checkPage(12);
      doc.setFillColor(245, 245, 245);
      doc.rect(marginLeft, y - 4, maxWidth, 8, 'F');
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 30, 30);
      doc.text(trimmed, pageWidth / 2, y, { align: 'center', maxWidth });
      y += 8;
      return;
    }

    // Entidades (PRESTADOR, CLIENTE)
    if (trimmed.startsWith('EL PRESTADOR:') || trimmed.startsWith('EL CLIENTE:')) {
      checkPage(8);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 30, 30);
      doc.text(trimmed, marginLeft, y, { maxWidth });
      y += 5;
      return;
    }

    // Items con viñeta
    if (trimmed.startsWith('  • ') || trimmed.startsWith('• ')) {
      checkPage(5);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(50, 50, 50);
      const bulletText = trimmed.replace(/^  • /, '').replace(/^• /, '');
      
      // Dibujar viñeta
      doc.setFillColor(200, 50, 50);
      doc.circle(marginLeft + 3, y - 1, 1, 'F');
      
      const lines = doc.splitTextToSize(bulletText, maxWidth - 8);
      lines.forEach((line: string) => {
        doc.text(line, marginLeft + 7, y, { maxWidth: maxWidth - 8 });
        y += 4;
      });
      return;
    }

    // Items numerados o con letra
    if (trimmed.match(/^[0-9]+\./) || trimmed.match(/^[a-z]\)/) || trimmed.match(/^[A-Z]\)/)) {
      checkPage(5);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(50, 50, 50);
      const lines = doc.splitTextToSize(trimmed, maxWidth - 3);
      lines.forEach((line: string) => {
        doc.text(line, marginLeft + 3, y, { maxWidth: maxWidth - 3 });
        y += 4;
      });
      return;
    }

    // Subtítulos internos (INCLUYE, NO INCLUYE, etc.)
    if (trimmed.match(/^(INCLUYE|NO INCLUYE|FORMATOS|ENTREGABLES|REVISIONES|PLAZO|DESCRIPCIÓN|RESUMEN|VALOR|FORMA|CONTRATO|ESTADO|SERVICIO|PLAN|INICIO|ENTREGA)/i)) {
      checkPage(6);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(80, 80, 80);
      doc.text(trimmed, marginLeft, y, { maxWidth });
      y += 5;
      return;
    }

    // Texto normal (fallback)
    checkPage(6);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(50, 50, 50);
    const lines = doc.splitTextToSize(trimmed, maxWidth);
    lines.forEach((line: string) => {
      checkPage(5);
      doc.text(line, marginLeft, y, { maxWidth });
      y += 4;
    });
  });

  // Pie de página
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(150, 150, 150);
    doc.text(
      `${contrato.numeroContrato} | Plago Corporation | Página ${i} de ${totalPages}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
  }

  doc.save(`Contrato-${contrato.numeroContrato}.pdf`);
};
