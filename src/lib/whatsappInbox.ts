import {
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
  type Timestamp,
} from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { db, functions } from '../firebase';

export interface WhatsAppConversation {
  id: string;
  phone: string;
  contactName?: string;
  userId?: string | null;
  clientEmail?: string;
  lastMessage?: string;
  lastMessageAt?: Timestamp;
  lastMessageDirection?: 'inbound' | 'outbound';
  unreadCount?: number;
  botPaused?: boolean;
  crmStatus?: 'open' | 'pending' | 'resolved';
  needsHuman?: boolean;
  leadSegment?: string;
  leadSegmentLabel?: string;
  tags?: string[];
  adminNotes?: string;
  pinnedMessage?: {
    messageDocId: string;
    body: string;
    waMessageId?: string | null;
    direction?: 'inbound' | 'outbound' | null;
    pinnedAt?: Timestamp;
    pinnedBy?: string;
  } | null;
}

export interface WhatsAppInboxMetrics {
  totalConversations: number;
  unreadConversations: number;
  totalUnreadMessages: number;
  botPausedCount: number;
  handoffsPending: number;
  linkedCount: number;
  activeToday: number;
  segments: Record<string, number>;
}

export interface ConversationSearchHit {
  phone: string;
  contactName: string | null;
  lastMessage: string | null;
  leadSegment: string | null;
  leadSegmentLabel: string | null;
  tags: string[];
  matchReason: string;
}

export interface MessageSearchHit {
  phone: string;
  contactName: string | null;
  body: string;
  createdAt: string | null;
  messageId: string;
}

export interface WhatsAppMessage {
  id: string;
  direction: 'inbound' | 'outbound';
  body: string;
  type?: string;
  source?: 'customer' | 'bot' | 'agent';
  senderName?: string;
  status?: string;
  mediaUrl?: string;
  mediaMimeType?: string;
  mediaFileName?: string;
  createdAt?: Timestamp;
  waMessageId?: string;
  starred?: boolean;
  pinned?: boolean;
  deleted?: boolean;
  agentReaction?: string;
  replyToWaMessageId?: string;
  replyToPreview?: string;
  replyToDirection?: 'inbound' | 'outbound';
}

export interface SendWhatsAppReplyOptions {
  replyToWaMessageId?: string;
  replyToPreview?: string;
  replyToDirection?: 'inbound' | 'outbound';
}

export function formatWhatsAppPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('57') && digits.length === 12) {
    return `+57 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return phone.startsWith('+') ? phone : `+${digits}`;
}

export function formatChatTime(ts?: Timestamp): string {
  if (!ts?.toDate) return '';
  const date = ts.toDate();
  const now = new Date();
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  if (isToday) {
    return date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  if (isYesterday) return 'Ayer';

  return date.toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit', year: '2-digit' });
}

export function formatMessageTime(ts?: Timestamp): string {
  if (!ts?.toDate) return '';
  return ts.toDate().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: true });
}

export function isWithin24hWindow(messages: WhatsAppMessage[]): boolean {
  const lastInbound = [...messages].reverse().find(m => m.direction === 'inbound');
  if (!lastInbound?.createdAt?.toMillis) return false;
  const hours = (Date.now() - lastInbound.createdAt.toMillis()) / 3_600_000;
  return hours < 24;
}

export function subscribeConversations(
  onData: (conversations: WhatsAppConversation[]) => void,
  onError?: (err: Error) => void,
): () => void {
  const q = query(
    collection(db, 'whatsappConversations'),
    orderBy('lastMessageAt', 'desc'),
    limit(150),
  );

  return onSnapshot(
    q,
    snap => {
      const items = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as WhatsAppConversation[];
      onData(items);
    },
    err => onError?.(err),
  );
}

export function subscribeMessages(
  phone: string,
  onData: (messages: WhatsAppMessage[]) => void,
  onError?: (err: Error) => void,
): () => void {
  const q = query(
    collection(db, 'whatsappConversations', phone, 'messages'),
    orderBy('createdAt', 'asc'),
    limit(300),
  );

  return onSnapshot(
    q,
    snap => {
      const items = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as WhatsAppMessage[];
      onData(items);
    },
    err => onError?.(err),
  );
}

export async function sendWhatsAppReply(
  phone: string,
  message: string,
  options: SendWhatsAppReplyOptions = {},
): Promise<void> {
  const callable = httpsCallable(functions, 'sendWhatsAppReply');
  await callable({
    phone,
    message,
    replyToWaMessageId: options.replyToWaMessageId,
    replyToPreview: options.replyToPreview,
    replyToDirection: options.replyToDirection,
  });
}

export async function sendWhatsAppTemplateFromInbox(
  phone: string,
  templateKey: string,
  params: string[],
): Promise<void> {
  const callable = httpsCallable(functions, 'sendWhatsAppTemplateReply');
  await callable({ phone, templateKey, params });
}

export async function sendWhatsAppMediaFromInbox(
  phone: string,
  file: File | Blob,
  mediaType: string,
  options: { fileName?: string } = {},
): Promise<void> {
  // In a real implementation, you'd upload to Firebase Storage first
  // For now, we'll use a placeholder URL
  const callable = httpsCallable(functions, 'sendWhatsAppMediaFromInbox');
  await callable({
    phone,
    fileUrl: 'placeholder',
    mediaType,
    fileName: options.fileName,
  });
}

export async function sendWhatsAppReaction(
  phone: string,
  messageDocId: string,
  waMessageId: string,
  emoji: string,
): Promise<void> {
  const callable = httpsCallable(functions, 'sendWhatsAppReaction');
  await callable({ phone, messageDocId, waMessageId, emoji });
}

export async function patchWhatsAppInboxMessage(
  phone: string,
  messageDocId: string,
  action: 'star' | 'delete' | 'pin',
  extra?: { starred?: boolean },
): Promise<void> {
  const callable = httpsCallable(functions, 'patchWhatsAppInboxMessage');
  await callable({ phone, messageDocId, action, ...extra });
}

export async function markWhatsAppConversationRead(phone: string): Promise<void> {
  const callable = httpsCallable(functions, 'markWhatsAppConversationRead');
  await callable({ phone });
}

export async function markAllWhatsAppConversationsRead(): Promise<void> {
  const callable = httpsCallable(functions, 'markAllWhatsAppConversationsRead');
  await callable({});
}

export async function setWhatsAppBotPaused(phone: string, paused: boolean): Promise<void> {
  const callable = httpsCallable(functions, 'setWhatsAppBotPaused');
  await callable({ phone, paused });
}

export async function saveWhatsAppConversationMeta(
  phone: string,
  notes: string,
  tags: string[],
  status: 'open' | 'pending' | 'resolved',
): Promise<void> {
  const callable = httpsCallable(functions, 'saveWhatsAppConversationMeta');
  await callable({ phone, notes, tags, status });
}

export async function fetchWhatsAppInboxMetrics(): Promise<WhatsAppInboxMetrics> {
  const callable = httpsCallable(functions, 'fetchWhatsAppInboxMetrics');
  const result = await callable({});
  return result.data as WhatsAppInboxMetrics;
}

export async function searchWhatsAppInboxGlobal(
  searchQuery: string,
): Promise<{ conversations: ConversationSearchHit[]; messageHits: MessageSearchHit[] }> {
  const callable = httpsCallable(functions, 'searchWhatsAppInboxGlobal');
  const result = await callable({ query: searchQuery });
  return result.data as { conversations: ConversationSearchHit[]; messageHits: MessageSearchHit[] };
}

export async function forwardWhatsAppMessage(
  fromPhone: string,
  toPhone: string,
  messageId: string,
): Promise<void> {
  // Forward by sending the message content to the new phone
  const callable = httpsCallable(functions, 'sendWhatsAppReply');
  await callable({ phone: toPhone, message: `[Reenviado] ${messageId}` });
}
