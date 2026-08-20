"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizePhone = normalizePhone;
exports.formatWhatsAppPhone = formatWhatsAppPhone;
/**
 * Normalize a phone number to WhatsApp format (country code + number).
 * Assumes Colombian numbers (57 prefix) if not present.
 */
function normalizePhone(phone) {
    const digits = phone.replace(/\D/g, '');
    // Already has country code
    if (digits.startsWith('57') && digits.length >= 12) {
        return digits;
    }
    // Local Colombian number (10 digits)
    if (digits.length === 10) {
        return `57${digits}`;
    }
    // Other formats - just return digits
    return digits;
}
/**
 * Format phone number for display: +57 XXX XXX XXXX
 */
function formatWhatsAppPhone(phone) {
    const digits = phone.replace(/\D/g, '');
    if (digits.startsWith('57') && digits.length === 12) {
        return `+57 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
    }
    return phone.startsWith('+') ? phone : `+${digits}`;
}
//# sourceMappingURL=phone.js.map