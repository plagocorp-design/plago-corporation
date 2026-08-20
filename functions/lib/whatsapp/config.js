"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.metaAppSecretParam = exports.whatsappVerifyTokenParam = exports.whatsappBusinessAccountIdParam = exports.whatsappPhoneNumberIdParam = exports.whatsappAccessTokenParam = void 0;
exports.getWhatsAppAccessToken = getWhatsAppAccessToken;
exports.getWhatsAppPhoneNumberId = getWhatsAppPhoneNumberId;
exports.getWhatsAppBusinessAccountId = getWhatsAppBusinessAccountId;
exports.getWhatsAppVerifyToken = getWhatsAppVerifyToken;
exports.getMetaAppSecret = getMetaAppSecret;
exports.isWhatsAppConfigured = isWhatsAppConfigured;
exports.messagesEndpoint = messagesEndpoint;
exports.getWebhookPublicUrl = getWebhookPublicUrl;
const params_1 = require("firebase-functions/params");
exports.whatsappAccessTokenParam = (0, params_1.defineString)('WHATSAPP_ACCESS_TOKEN', { default: '' });
exports.whatsappPhoneNumberIdParam = (0, params_1.defineString)('WHATSAPP_PHONE_NUMBER_ID', { default: '' });
exports.whatsappBusinessAccountIdParam = (0, params_1.defineString)('WHATSAPP_BUSINESS_ACCOUNT_ID', { default: '' });
exports.whatsappVerifyTokenParam = (0, params_1.defineString)('WHATSAPP_VERIFY_TOKEN', { default: 'plago_wa_verify' });
exports.metaAppSecretParam = (0, params_1.defineString)('META_APP_SECRET', { default: '' });
const GRAPH_API = 'https://graph.facebook.com/v21.0';
function getWhatsAppAccessToken() {
    return exports.whatsappAccessTokenParam.value().trim();
}
function getWhatsAppPhoneNumberId() {
    return exports.whatsappPhoneNumberIdParam.value().trim();
}
function getWhatsAppBusinessAccountId() {
    return exports.whatsappBusinessAccountIdParam.value().trim();
}
function getWhatsAppVerifyToken() {
    return exports.whatsappVerifyTokenParam.value().trim() || 'plago_wa_verify';
}
function getMetaAppSecret() {
    return exports.metaAppSecretParam.value().trim();
}
function isWhatsAppConfigured() {
    return Boolean(getWhatsAppAccessToken() && getWhatsAppPhoneNumberId());
}
function messagesEndpoint() {
    return `${GRAPH_API}/${getWhatsAppPhoneNumberId()}/messages`;
}
function getWebhookPublicUrl() {
    return 'https://us-central1-plagocorpco.cloudfunctions.net/whatsappWebhook';
}
//# sourceMappingURL=config.js.map