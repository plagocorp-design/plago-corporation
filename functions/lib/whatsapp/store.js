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
exports.saveIncomingMessage = saveIncomingMessage;
exports.saveOutgoingMessage = saveOutgoingMessage;
exports.markConversationRead = markConversationRead;
exports.markAllConversationsRead = markAllConversationsRead;
exports.setBotPaused = setBotPaused;
exports.patchMessage = patchMessage;
exports.saveConversationMeta = saveConversationMeta;
const admin = __importStar(require("firebase-admin"));
function getDb() {
    return admin.firestore();
}
/**
 * Save an incoming message from a customer
 */
async function saveIncomingMessage(phone, message, contactName) {
    const db = getDb();
    const conversationRef = db.collection('whatsappConversations').doc(phone);
    const messagesRef = conversationRef.collection('messages');
    const docRef = await messagesRef.add(Object.assign(Object.assign({}, message), { createdAt: admin.firestore.FieldValue.serverTimestamp() }));
    await conversationRef.set({
        phone,
        contactName: contactName || null,
        lastMessage: message.body,
        lastMessageAt: admin.firestore.FieldValue.serverTimestamp(),
        lastMessageDirection: message.direction,
        unreadCount: admin.firestore.FieldValue.increment(1),
    }, { merge: true });
    return docRef.id;
}
/**
 * Save an outgoing message from the agent
 */
async function saveOutgoingMessage(phone, message) {
    const db = getDb();
    const conversationRef = db.collection('whatsappConversations').doc(phone);
    const messagesRef = conversationRef.collection('messages');
    const docRef = await messagesRef.add(Object.assign(Object.assign({}, message), { source: 'agent', createdAt: admin.firestore.FieldValue.serverTimestamp() }));
    await conversationRef.set({
        phone,
        lastMessage: message.body,
        lastMessageAt: admin.firestore.FieldValue.serverTimestamp(),
        lastMessageDirection: 'outbound',
    }, { merge: true });
    return docRef.id;
}
/**
 * Mark a conversation as read
 */
async function markConversationRead(phone) {
    const db = getDb();
    const conversationRef = db.collection('whatsappConversations').doc(phone);
    await conversationRef.update({ unreadCount: 0 });
}
/**
 * Mark all conversations as read
 */
async function markAllConversationsRead() {
    const db = getDb();
    const snapshot = await db
        .collection('whatsappConversations')
        .where('unreadCount', '>', 0)
        .get();
    const batch = db.batch();
    snapshot.docs.forEach(doc => {
        batch.update(doc.ref, { unreadCount: 0 });
    });
    await batch.commit();
}
/**
 * Set bot paused state for a conversation
 */
async function setBotPaused(phone, paused) {
    const db = getDb();
    const conversationRef = db.collection('whatsappConversations').doc(phone);
    await conversationRef.update({ botPaused: paused });
}
/**
 * Patch a message (star, delete, pin)
 */
async function patchMessage(phone, messageDocId, action, extra) {
    var _a, _b;
    const db = getDb();
    const messageRef = db
        .collection('whatsappConversations')
        .doc(phone)
        .collection('messages')
        .doc(messageDocId);
    const update = {};
    if (action === 'star') {
        update.starred = (_a = extra === null || extra === void 0 ? void 0 : extra.starred) !== null && _a !== void 0 ? _a : true;
    }
    else if (action === 'delete') {
        update.deleted = true;
    }
    else if (action === 'pin') {
        update.pinned = (_b = extra === null || extra === void 0 ? void 0 : extra.pinned) !== null && _b !== void 0 ? _b : true;
    }
    await messageRef.update(update);
}
/**
 * Save conversation metadata (CRM status, notes, tags)
 */
async function saveConversationMeta(phone, notes, tags, crmStatus) {
    const db = getDb();
    const conversationRef = db.collection('whatsappConversations').doc(phone);
    await conversationRef.update({
        adminNotes: notes,
        tags,
        crmStatus,
    });
}
//# sourceMappingURL=store.js.map