import emailjs from '@emailjs/nodejs';

const SERVICE_ID = 'service_k7ep4st';
const TEMPLATE_ID = 'template_gug5gxs';
const PUBLIC_KEY = 'KI5w2302MVaOFfkiZ';
const PRIVATE_KEY = '0Zfpfk882YX9aQWnG_joh';

const templateParams = {
  to_name: 'David Jaimes',
  to_email: 'plago1806@gmail.com',
  from_name: 'Plago Corporation',
  from_email: 'plago.corp@gmail.com',
  contrato_numero: 'PLG-20260728-001',
  servicio_tipo: 'Desarrollo Web',
  servicio_plan: 'Profesional',
  precio_total: '$5.500.000 COP',
  fecha_inicio: '2026-07-28',
  fecha_entrega: '2026-08-28',
  link_firma: 'https://plago.co/firma/test-demo',
  prestador_nombre: 'David Jaimes',
  prestador_empresa: 'Plago Corporation',
  prestador_whatsapp: '573216886568',
  prestador_email: 'plago.corp@gmail.com',
  subject: 'Contrato PLG-20260728-001 — Plago Corporation',
};

async function main() {
  try {
    console.log('📧 Enviando email de prueba a plago1806@gmail.com...');
    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams,
      { publicKey: PUBLIC_KEY, privateKey: PRIVATE_KEY }
    );
    console.log('✅ Email enviado exitosamente!');
    console.log('Status:', response.status);
    console.log('Text:', response.text);
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

main();
