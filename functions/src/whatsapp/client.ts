import {
  getWhatsAppAccessToken,
  isWhatsAppConfigured,
  messagesEndpoint,
} from './config';

export interface SendResult {
  ok: boolean;
  messageId?: string;
  error?: string;
}

export function truncateWaButtonTitle(title: string, max = 20): string {
  const chars = Array.from(title);
  if (chars.length <= max) return title;
  return chars.slice(0, max).join('');
}

async function postMessage(body: Record<string, unknown>): Promise<SendResult> {
  if (!isWhatsAppConfigured()) {
    return { ok: false, error: 'WhatsApp API no configurada' };
  }

  const res = await fetch(messagesEndpoint(), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getWhatsAppAccessToken()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = (await res.json()) as {
    messages?: { id: string }[];
    contacts?: { input?: string; wa_id?: string }[];
    error?: { message?: string; code?: number; error_subcode?: number };
  };

  const messageId = data.messages?.[0]?.id;
  if (!res.ok || !messageId) {
    const errMsg = data.error?.message || `HTTP ${res.status}`;
    console.error('[wa] postMessage failed:', {
      errMsg,
      code: data.error?.code,
      subcode: data.error?.error_subcode,
      to: body.to,
      type: body.type,
    });
    return { ok: false, error: errMsg };
  }

  return { ok: true, messageId };
}

export async function sendText(to: string, text: string): Promise<SendResult> {
  return postMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: { body: text },
  });
}

export async function sendTemplate(
  to: string,
  templateName: string,
  langCode: string,
  params: { type: string; text: string }[] = [],
): Promise<SendResult> {
  const components: unknown[] = [];
  if (params.length > 0) {
    components.push({ type: 'body', parameters: params });
  }
  return postMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'template',
    template: {
      name: templateName,
      language: { code: langCode },
      ...(components.length > 0 ? { components } : {}),
    },
  });
}

export async function sendImage(
  to: string,
  imageUrl: string,
  caption?: string,
): Promise<SendResult> {
  return postMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'image',
    image: {
      link: imageUrl,
      ...(caption ? { caption } : {}),
    },
  });
}

export async function sendAudio(
  to: string,
  audioUrl: string,
): Promise<SendResult> {
  return postMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'audio',
    audio: { link: audioUrl },
  });
}

export async function sendDocument(
  to: string,
  documentUrl: string,
  fileName: string,
  mimeType?: string,
): Promise<SendResult> {
  return postMessage({
    messaging_product: 'whatsapp',
    to,
    type: 'document',
    document: {
      link: documentUrl,
      filename: fileName,
      ...(mimeType ? { mime_type: mimeType } : {}),
    },
  });
}

export async function sendReaction(
  to: string,
  messageId: string,
  emoji: string,
): Promise<SendResult> {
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
