import { defineString } from 'firebase-functions/params';

export const whatsappAccessTokenParam = defineString('WHATSAPP_ACCESS_TOKEN', { default: '' });
export const whatsappPhoneNumberIdParam = defineString('WHATSAPP_PHONE_NUMBER_ID', { default: '' });
export const whatsappBusinessAccountIdParam = defineString('WHATSAPP_BUSINESS_ACCOUNT_ID', { default: '' });
export const whatsappVerifyTokenParam = defineString('WHATSAPP_VERIFY_TOKEN', { default: 'plago_wa_verify' });
export const metaAppSecretParam = defineString('META_APP_SECRET', { default: '' });

const GRAPH_API = 'https://graph.facebook.com/v21.0';

export function getWhatsAppAccessToken(): string {
  return whatsappAccessTokenParam.value().trim();
}

export function getWhatsAppPhoneNumberId(): string {
  return whatsappPhoneNumberIdParam.value().trim();
}

export function getWhatsAppBusinessAccountId(): string {
  return whatsappBusinessAccountIdParam.value().trim();
}

export function getWhatsAppVerifyToken(): string {
  return whatsappVerifyTokenParam.value().trim() || 'plago_wa_verify';
}

export function getMetaAppSecret(): string {
  return metaAppSecretParam.value().trim();
}

export function isWhatsAppConfigured(): boolean {
  return Boolean(getWhatsAppAccessToken() && getWhatsAppPhoneNumberId());
}

export function messagesEndpoint(): string {
  return `${GRAPH_API}/${getWhatsAppPhoneNumberId()}/messages`;
}

export function getWebhookPublicUrl(): string {
  return 'https://us-central1-plagocorpco.cloudfunctions.net/whatsappWebhook';
}
