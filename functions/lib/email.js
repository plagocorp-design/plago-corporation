"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = sendEmail;
const admin = __importStar(require("firebase-admin"));
const functions = __importStar(require("firebase-functions"));
const params_1 = require("firebase-functions/params");
const resend_1 = require("resend");
const nodemailer = __importStar(require("nodemailer"));
/* ============================================
   Envío de correo con fallback — Plago Corporation
   ============================================
   Cascada de entrega:
     1) Resend (proveedor principal)
     2) Gmail SMTP vía Cloud Functions (fallback)
     3) Cola en Firestore (`mailQueue`) como último recurso
*/
const resendApiKeyParam = (0, params_1.defineString)('RESEND_API_KEY', { default: '' });
const gmailUserParam = (0, params_1.defineString)('GMAIL_USER', { default: '' });
const gmailAppPasswordParam = (0, params_1.defineString)('GMAIL_APP_PASSWORD', { default: '' });
let resendClient;
function getResendClient() {
    var _a;
    if (resendClient === undefined) {
        const key = resendApiKeyParam.value().trim() || ((_a = functions.config().resend) === null || _a === void 0 ? void 0 : _a.api_key) || '';
        resendClient = key ? new resend_1.Resend(key) : null;
    }
    return resendClient;
}
let mailer;
function getMailer() {
    var _a, _b;
    if (mailer === undefined) {
        const user = gmailUserParam.value().trim() || ((_a = functions.config().gmail) === null || _a === void 0 ? void 0 : _a.user) || '';
        const pass = (gmailAppPasswordParam.value().trim() || ((_b = functions.config().gmail) === null || _b === void 0 ? void 0 : _b.app_password) || '').replace(/\s+/g, '');
        mailer =
            user && pass
                ? nodemailer.createTransport({ service: 'gmail', auth: { user, pass } })
                : null;
    }
    return mailer;
}
function gmailFrom(originalFrom) {
    var _a;
    const user = gmailUserParam.value().trim() || ((_a = functions.config().gmail) === null || _a === void 0 ? void 0 : _a.user) || '';
    const nameMatch = originalFrom.match(/^\s*"?([^"<]+?)"?\s*</);
    const name = nameMatch ? nameMatch[1].trim() : 'Plago Corporation';
    return `${name} <${user}>`;
}
/**
 * Send email with automatic fallback. Never throws.
 */
async function sendEmail(payload) {
    const { from, to, subject, html, text, replyTo, headers } = payload;
    const hasHeaders = !!headers && Object.keys(headers).length > 0;
    // 1) Primary: Resend
    const resend = getResendClient();
    if (resend) {
        try {
            const res = await resend.emails.send(Object.assign(Object.assign(Object.assign({ from,
                to,
                subject,
                html }, (text ? { text } : {})), (replyTo ? { replyTo } : {})), (hasHeaders ? { headers } : {})));
            if (!res.error)
                return { ok: true, channel: 'resend' };
            console.error('[email] Resend error, activating Gmail fallback:', JSON.stringify(res.error));
        }
        catch (err) {
            const msg = (err === null || err === void 0 ? void 0 : err.message) || String(err);
            if (msg.includes('rate') || msg.includes('quota') || msg.includes('limit')) {
                console.warn('[email] Resend rate limit hit, falling back to Gmail SMTP');
            }
            else {
                console.error('[email] Resend exception, activating Gmail fallback:', msg);
            }
        }
    }
    // 2) Fallback: Gmail SMTP
    const smtp = getMailer();
    if (smtp) {
        try {
            await smtp.sendMail(Object.assign(Object.assign(Object.assign({ from: gmailFrom(from), to: Array.isArray(to) ? to.join(', ') : to, subject,
                html }, (text ? { text } : {})), (replyTo ? { replyTo } : {})), (hasHeaders ? { headers } : {})));
            console.log('[email] Sent via Gmail SMTP:', subject);
            return { ok: true, channel: 'gmail' };
        }
        catch (err) {
            console.error('[email] Gmail SMTP fallback failed:', err);
        }
    }
    // 3) Last resort: queue in Firestore
    try {
        await admin.firestore().collection('mailQueue').add({
            to,
            from,
            subject,
            html,
            text: text || null,
            replyTo: replyTo || null,
            status: 'pending',
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        console.warn('[email] Email queued in mailQueue:', subject);
        return { ok: false, channel: 'queued' };
    }
    catch (err) {
        console.error('[email] Could not queue email:', err);
        return { ok: false, channel: 'none', error: String(err) };
    }
}
//# sourceMappingURL=email.js.map