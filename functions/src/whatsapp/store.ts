import * as admin from 'firebase-admin';

function getDb() {
  return admin.firestore();
}

export interface WhatsAppMessageData {
  direction: 'inbound' | 'outbound';
  body: string;
  type: string;
  source: 'customer' | 'bot' | 'agent';
  senderName?: string;
  status?: string;
  mediaUrl?: string;
  mediaMimeType?: string;
  mediaFileName?: string;
  waMessageId?: string;
  replyToWaMessageId?: string;
  replyToPreview?: string;
  replyToDirection?: 'inbound' | 'outbound';
}

/**
 * Save an incoming message from a customer
 */
export async function saveIncomingMessage(
  phone: string,
  message: WhatsAppMessageData,
  contactName?: string,
): Promise<string> {
  const db = getDb();
  const conversationRef = db.collection('whatsappConversations').doc(phone);
  const messagesRef = conversationRef.collection('messages');
  
  const docRef = await messagesRef.add({
    ...message,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  await conversationRef.set(
    {
      phone,
      contactName: contactName || null,
      lastMessage: message.body,
      lastMessageAt: admin.firestore.FieldValue.serverTimestamp(),
      lastMessageDirection: message.direction,
      unreadCount: admin.firestore.FieldValue.increment(1),
    },
    { merge: true },
  );

  return docRef.id;
}

/**
 * Save an outgoing message from the agent
 */
export async function saveOutgoingMessage(
  phone: string,
  message: WhatsAppMessageData,
): Promise<string> {
  const db = getDb();
  const conversationRef = db.collection('whatsappConversations').doc(phone);
  const messagesRef = conversationRef.collection('messages');
  
  const docRef = await messagesRef.add({
    ...message,
    source: 'agent',
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  await conversationRef.set(
    {
      phone,
      lastMessage: message.body,
      lastMessageAt: admin.firestore.FieldValue.serverTimestamp(),
      lastMessageDirection: 'outbound',
    },
    { merge: true },
  );

  return docRef.id;
}

/**
 * Mark a conversation as read
 */
export async function markConversationRead(phone: string): Promise<void> {
  const db = getDb();
  const conversationRef = db.collection('whatsappConversations').doc(phone);
  await conversationRef.update({ unreadCount: 0 });
}

/**
 * Mark all conversations as read
 */
export async function markAllConversationsRead(): Promise<void> {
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
export async function setBotPaused(phone: string, paused: boolean): Promise<void> {
  const db = getDb();
  const conversationRef = db.collection('whatsappConversations').doc(phone);
  await conversationRef.update({ botPaused: paused });
}

/**
 * Patch a message (star, delete, pin)
 */
export async function patchMessage(
  phone: string,
  messageDocId: string,
  action: 'star' | 'delete' | 'pin',
  extra?: { starred?: boolean; pinned?: boolean },
): Promise<void> {
  const db = getDb();
  const messageRef = db
    .collection('whatsappConversations')
    .doc(phone)
    .collection('messages')
    .doc(messageDocId);

  const update: Record<string, unknown> = {};

  if (action === 'star') {
    update.starred = extra?.starred ?? true;
  } else if (action === 'delete') {
    update.deleted = true;
  } else if (action === 'pin') {
    update.pinned = extra?.pinned ?? true;
  }

  await messageRef.update(update);
}

/**
 * Save conversation metadata (CRM status, notes, tags)
 */
export async function saveConversationMeta(
  phone: string,
  notes: string,
  tags: string[],
  crmStatus: 'open' | 'pending' | 'resolved',
): Promise<void> {
  const db = getDb();
  const conversationRef = db.collection('whatsappConversations').doc(phone);
  await conversationRef.update({
    adminNotes: notes,
    tags,
    crmStatus,
  });
}
