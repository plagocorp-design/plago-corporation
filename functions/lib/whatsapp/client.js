"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.truncateWaButtonTitle = truncateWaButtonTitle;
exports.sendText = sendText;
exports.sendTemplate = sendTemplate;
exports.sendImage = sendImage;
exports.sendAudio = sendAudio;
exports.sendDocument = sendDocument;
exports.sendReaction = sendReaction;
const config_1 = require("./config");
function truncateWaButtonTitle(title, max = 20) {
    const chars = Array.from(title);
    if (chars.length <= max)
        return title;
    return chars.slice(0, max).join('');
}
async function postMessage(body) {
    var _a, _b, _c, _d, _e;
    if (!(0, config_1.isWhatsAppConfigured)()) {
        return { ok: false, error: 'WhatsApp API no configurada' };
    }
    const res = await fetch((0, config_1.messagesEndpoint)(), {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${(0, config_1.getWhatsAppAccessToken)()}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    });
    const data = (await res.json());
    const messageId = (_b = (_a = data.messages) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.id;
    if (!res.ok || !messageId) {
        const errMsg = ((_c = data.error) === null || _c === void 0 ? void 0 : _c.message) || `HTTP ${res.status}`;
        console.error('[wa] postMessage failed:', {
            errMsg,
            code: (_d = data.error) === null || _d === void 0 ? void 0 : _d.code,
            subcode: (_e = data.error) === null || _e === void 0 ? void 0 : _e.error_subcode,
            to: body.to,
            type: body.type,
        });
        return { ok: false, error: errMsg };
    }
    return { ok: true, messageId };
}
async function sendText(to, text) {
    return postMessage({
        messaging_product: 'whatsapp',
        to,
        type: 'text',
        text: { body: text },
    });
}
async function sendTemplate(to, templateName, langCode, params = []) {
    const components = [];
    if (params.length > 0) {
        components.push({ type: 'body', parameters: params });
    }
    return postMessage({
        messaging_product: 'whatsapp',
        to,
        type: 'template',
        template: Object.assign({ name: templateName, language: { code: langCode } }, (components.length > 0 ? { components } : {})),
    });
}
async function sendImage(to, imageUrl, caption) {
    return postMessage({
        messaging_product: 'whatsapp',
        to,
        type: 'image',
        image: Object.assign({ link: imageUrl }, (caption ? { caption } : {})),
    });
}
async function sendAudio(to, audioUrl) {
    return postMessage({
        messaging_product: 'whatsapp',
        to,
        type: 'audio',
        audio: { link: audioUrl },
    });
}
async function sendDocument(to, documentUrl, fileName, mimeType) {
    return postMessage({
        messaging_product: 'whatsapp',
        to,
        type: 'document',
        document: Object.assign({ link: documentUrl, filename: fileName }, (mimeType ? { mime_type: mimeType } : {})),
    });
}
async function sendReaction(to, messageId, emoji) {
    return postMessage({
        messaging_product: 'whatsapp',
        to,
        type: 'reaction',
        reaction: {
            message_id: messageId,
            emoji,
        },
    });
}
//# sourceMappingURL=client.js.map