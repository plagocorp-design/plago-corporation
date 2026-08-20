// Mensajes prellenados por servicio para WhatsApp.
// Cuando alguien escribe desde una página de servicio, David sabe exactamente
// qué necesita el lead y puede responder con contexto.

export const WHATSAPP_MENSAJES: Record<string, string> = {
  'desarrollo-web': 'Hola, me interesa una página web para mi negocio',
  'seo-local': 'Hola, quiero aparecer en Google',
  'automatizacion-whatsapp': 'Hola, quiero automatizar mi WhatsApp',
  'branding': 'Hola, me interesa un proyecto de branding para mi negocio',
  'estrategia-digital': 'Hola, quiero una estrategia digital para mi negocio',
  'contenido-y-produccion': 'Hola, necesito contenido profesional para mis redes',
  'publicidad-google-ads': 'Hola, quiero publicidad en Google para mi negocio',
  'desarrollo-de-apps': 'Hola, me interesa desarrollar una app',
  'ecommerce': 'Hola, quiero una tienda online para vender mis productos',
  'software-a-medida': 'Hola, necesito un software a medida para mi negocio',
};

// Mensaje genérico para contactos que no vienen de un servicio específico
export const WHATSAPP_MSG_DEFAULT = 'Hola Plago Corp, quiero información sobre sus servicios.';
