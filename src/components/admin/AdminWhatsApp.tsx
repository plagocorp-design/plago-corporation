import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Search,
  MoreVertical,
  Send,
  ArrowLeft,
  Phone,
  User,
  CheckCheck,
  ExternalLink,
  X,
  Loader2,
  Lock,
  UserPlus,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  subscribeConversations,
  subscribeMessages,
  sendWhatsAppReply,
  markWhatsAppConversationRead,
  markAllWhatsAppConversationsRead,
  setWhatsAppBotPaused,
  saveWhatsAppConversationMeta,
  formatWhatsAppPhone,
  formatChatTime,
  isWithin24hWindow,
  type WhatsAppConversation,
  type WhatsAppMessage,
} from '../../lib/whatsappInbox';
import { cn } from '../../lib/utils';

type InboxFilter = 'all' | 'unread' | 'humano' | 'paused' | 'vip' | 'at_risk';

interface ReplyTarget {
  waMessageId?: string;
  preview: string;
  direction: 'inbound' | 'outbound';
}

function Avatar({ name, size = 10 }: { name: string; size?: number }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase();
  const hue = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 360;

  return (
    <div
      className={cn('rounded-full flex items-center justify-center shrink-0 text-white font-medium')}
      style={{
        width: size * 4,
        height: size * 4,
        backgroundColor: `hsl(${hue}, 35%, 45%)`,
        fontSize: size * 1.5,
      }}
    >
      {initials || '?'}
    </div>
  );
}

interface AdminWhatsAppProps {
  fullScreen?: boolean;
  staffMode?: boolean;
  initialPhone?: string | null;
  onInitialPhoneConsumed?: () => void;
  onMobileChatChange?: (inChat: boolean) => void;
}

export default function AdminWhatsApp({
  fullScreen = false,
  staffMode = false,
  initialPhone = null,
  onInitialPhoneConsumed,
  onMobileChatChange,
}: AdminWhatsAppProps = {}) {
  const [conversations, setConversations] = useState<WhatsAppConversation[]>([]);
  const [selectedPhone, setSelectedPhone] = useState<string | null>(null);
  const [messages, setMessages] = useState<WhatsAppMessage[]>([]);
  const [search, setSearch] = useState('');
  const [inboxFilter, setInboxFilter] = useState<InboxFilter>('all');
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [crmCollapsed, setCrmCollapsed] = useState(staffMode || fullScreen);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(!staffMode);
  const [replyTo, setReplyTo] = useState<ReplyTarget | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const selectedConversation = useMemo(
    () => conversations.find(c => c.id === selectedPhone || c.phone === selectedPhone),
    [conversations, selectedPhone],
  );

  const totalUnread = useMemo(
    () => conversations.reduce((sum, c) => sum + (c.unreadCount || 0), 0),
    [conversations],
  );

  const filteredConversations = useMemo(() => {
    let list = conversations;

    if (inboxFilter === 'unread') {
      list = list.filter(c => (c.unreadCount || 0) > 0);
    } else if (inboxFilter === 'humano') {
      list = list.filter(c => c.needsHuman && c.crmStatus !== 'resolved');
    } else if (inboxFilter === 'paused') {
      list = list.filter(c => c.botPaused);
    } else if (inboxFilter === 'vip') {
      list = list.filter(c => c.leadSegment === 'vip');
    } else if (inboxFilter === 'at_risk') {
      list = list.filter(c => c.leadSegment === 'at_risk');
    }

    const q = search.trim().toLowerCase();
    if (!q) return list;

    return list.filter(c => {
      const name = (c.contactName || '').toLowerCase();
      const phone = formatWhatsAppPhone(c.phone).toLowerCase();
      const preview = (c.lastMessage || '').toLowerCase();
      const notes = (c.adminNotes || '').toLowerCase();
      const email = (c.clientEmail || '').toLowerCase();
      return (
        name.includes(q) ||
        phone.includes(q) ||
        preview.includes(q) ||
        notes.includes(q) ||
        email.includes(q)
      );
    });
  }, [conversations, search, inboxFilter]);

  const displayedMessages = useMemo(() => {
    return messages.filter(m => !m.deleted);
  }, [messages]);

  const canSendFreeText = useMemo(() => isWithin24hWindow(messages), [messages]);
  const displayName = selectedConversation?.contactName || formatWhatsAppPhone(selectedPhone || '');

  useEffect(() => {
    const unsub = subscribeConversations(
      items => {
        setConversations(items);
        setListError(null);
        setLoadingList(false);
      },
      err => {
        setListError(err.message || 'No se pudo cargar las conversaciones');
        setLoadingList(false);
      },
    );
    return unsub;
  }, []);

  useEffect(() => {
    if (!initialPhone) return;
    setSelectedPhone(initialPhone);
    setMobileShowChat(true);
    onInitialPhoneConsumed?.();
  }, [initialPhone, onInitialPhoneConsumed]);

  useEffect(() => {
    setReplyTo(null);
    if (!selectedPhone) {
      setMessages([]);
      return;
    }

    const unsub = subscribeMessages(selectedPhone, setMessages);
    markWhatsAppConversationRead(selectedPhone).catch(() => {});
    return unsub;
  }, [selectedPhone]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!staffMode) return;
    const syncMobileChat = () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      onMobileChatChange?.(isMobile && mobileShowChat && !!selectedPhone);
    };
    syncMobileChat();
    window.addEventListener('resize', syncMobileChat);
    return () => window.removeEventListener('resize', syncMobileChat);
  }, [staffMode, mobileShowChat, selectedPhone, onMobileChatChange]);

  const selectConversation = useCallback((phone: string) => {
    setSelectedPhone(phone);
    setMobileShowChat(true);
    setDraft('');
    setSearch('');
    setReplyTo(null);
  }, []);

  const handleSend = async () => {
    const text = draft.trim();
    if (!text || !selectedPhone || sending) return;

    if (!canSendFreeText) {
      alert('Pasaron más de 24h sin respuesta. Solo puedes enviar plantillas.');
      return;
    }

    setSending(true);
    setDraft('');
    const reply = replyTo;
    setReplyTo(null);
    try {
      await sendWhatsAppReply(selectedPhone, text, {
        replyToWaMessageId: reply?.waMessageId,
        replyToPreview: reply?.preview,
        replyToDirection: reply?.direction,
      });
      inputRef.current?.focus();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'No se pudo enviar el mensaje';
      alert(msg);
      setDraft(text);
      if (reply) setReplyTo(reply);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const openWhatsApp = (phone: string) => {
    window.open(`https://wa.me/${phone}`, '_blank');
  };

  const openEmail = (email: string) => {
    window.open(`mailto:${email}`, '_blank');
  };

  return (
    <div className={cn('flex w-full overflow-hidden bg-[#111b21] text-[#e9edef]', fullScreen ? 'h-full' : 'h-[calc(100vh-80px)]')}>
      {/* Panel izquierdo — lista de chats */}
      <aside
        className={cn(
          'flex flex-col border-r border-[#2a3942] bg-[#111b21]',
          'w-full md:w-[32%] md:min-w-[300px] md:max-w-[420px]',
          mobileShowChat ? 'hidden md:flex' : 'flex',
        )}
      >
        <header className="h-[60px] px-4 flex items-center justify-between bg-[#202c33] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#dc2626] flex items-center justify-center">
              <MessageCircle size={20} className="text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-[15px] font-medium truncate">WhatsApp</p>
                {totalUnread > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#dc2626] text-[11px] font-semibold text-white flex items-center justify-center">
                    {totalUnread > 99 ? '99+' : totalUnread}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#8696a0] truncate">Plago Corporation</p>
            </div>
          </div>
        </header>

        <div className="px-3 py-2 bg-[#111b21] shrink-0">
          <div className="flex items-center gap-3 px-3 py-2 bg-[#202c33] rounded-lg">
            <Search size={16} className="text-[#8696a0] shrink-0" />
            <input
              type="text"
              placeholder="Buscar nombre, teléfono, notas..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-[14px] text-[#e9edef] placeholder:text-[#8696a0] outline-none"
            />
          </div>
        </div>

        <div className="flex gap-1 px-3 py-2 overflow-x-auto scrollbar-hide">
          {([
            { id: 'all' as const, label: 'Todos' },
            { id: 'unread' as const, label: 'No leídos' },
            { id: 'humano' as const, label: '🙋 Atención humana' },
            ...(!staffMode || showAdvancedFilters
              ? [
                  { id: 'paused' as const, label: 'Bot pausado' },
                  { id: 'vip' as const, label: 'VIP' },
                  { id: 'at_risk' as const, label: 'En riesgo' },
                ]
              : []),
          ] as { id: InboxFilter; label: string }[]).map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setInboxFilter(tab.id)}
              className={cn(
                'px-3 py-1 rounded-full text-[12px] font-medium transition-colors whitespace-nowrap',
                inboxFilter === tab.id
                  ? 'bg-[#dc2626] text-white'
                  : 'bg-[#202c33] text-[#8696a0] hover:text-[#e9edef]',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {loadingList && (
            <p className="text-center text-[#8696a0] text-sm py-8">Cargando conversaciones...</p>
          )}
          {listError && (
            <div className="mx-3 my-4 px-3 py-2 rounded-lg bg-[#40252c] text-[#ffb4b4] text-xs">
              {listError}
            </div>
          )}
          {!loadingList && !listError && filteredConversations.length === 0 && (
            <div className="text-center px-6 py-12 text-[#8696a0]">
              <p className="text-sm">Sin conversaciones aún.</p>
              <p className="text-xs mt-2">
                Cuando un cliente escriba, aparecerá aquí.
              </p>
            </div>
          )}
          {filteredConversations.map(conv => {
            const isActive = selectedPhone === conv.id || selectedPhone === conv.phone;
            const name = conv.contactName || formatWhatsAppPhone(conv.phone);
            const unread = conv.unreadCount || 0;
            const isOutbound = conv.lastMessageDirection === 'outbound';

            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => selectConversation(conv.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-3 min-h-[72px] hover:bg-[#202c33] active:bg-[#2a3942] transition-colors text-left border-b border-[#2a3942]/60',
                  isActive && 'bg-[#2a3942]',
                )}
              >
                <Avatar name={name} size={10} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#e9edef] truncate flex items-center gap-1.5 text-[17px]">
                      {name}
                      {conv.leadSegment === 'vip' && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#3d2a00] text-[#ffd279]">VIP</span>
                      )}
                      {conv.leadSegment === 'at_risk' && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#3d1a1a] text-[#ffb4b4]">Riesgo</span>
                      )}
                    </span>
                    <span
                      className={cn(
                        'text-[12px] shrink-0',
                        unread > 0 ? 'text-[#dc2626] font-medium' : 'text-[#8696a0]',
                      )}
                    >
                      {formatChatTime(conv.lastMessageAt)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <p className="text-[14px] text-[#8696a0] truncate flex items-center gap-1">
                      {isOutbound && (
                        <CheckCheck
                          size={14}
                          className={cn('shrink-0', unread > 0 ? 'text-[#53bdeb]' : 'text-[#8696a0]')}
                        />
                      )}
                      {conv.lastMessage || 'Sin mensajes'}
                    </p>
                    {unread > 0 && (
                      <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#dc2626] text-[12px] font-semibold text-white flex items-center justify-center shrink-0">
                        {unread > 99 ? '99+' : unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Panel derecho — chat activo */}
      <section
        className={cn(
          'flex-1 flex flex-col min-w-0 bg-[#0b141a]',
          mobileShowChat ? 'flex w-full' : 'hidden md:flex',
        )}
      >
        {!selectedPhone ? (
          <div className="flex-1 flex flex-col items-center justify-center bg-[#222e35] border-b-[6px] border-[#dc2626]">
            <div className="max-w-md text-center px-8">
              <div className="w-[280px] h-[160px] mx-auto mb-6 opacity-25">
                <svg viewBox="0 0 303 172" className="w-full h-full fill-[#364147]">
                  <path d="M229.565 160.985c-6.007 0-10.89-4.883-10.89-10.89s4.883-10.89 10.89-10.89 10.89 4.883 10.89 10.89-4.883 10.89-10.89 10.89zm-156.13-10.89c0 6.007 4.883 10.89 10.89 10.89s10.89-4.883 10.89-10.89-4.883-10.89-10.89-10.89-10.89 4.883-10.89 10.89zm156.13-43.56c-6.007 0-10.89-4.883-10.89-10.89s4.883-10.89 10.89-10.89 10.89 4.883 10.89 10.89-4.883 10.89-10.89 10.89zm-156.13-10.89c0 6.007 4.883 10.89 10.89 10.89s10.89-4.883 10.89-10.89-4.883-10.89-10.89-10.89-10.89 4.883-10.89 10.89z" />
                </svg>
              </div>
              <h2 className="text-[28px] sm:text-[32px] font-light text-[#e9edef] mb-3">
                WhatsApp Business
              </h2>
              <p className="text-[14px] text-[#8696a0] leading-relaxed">
                Selecciona un chat de la lista para empezar a responder.
              </p>
              <p className="text-[12px] text-[#667781] mt-6 flex items-center justify-center gap-1">
                <Lock size={12} /> Mensajes cifrados de extremo a extremo.
              </p>
            </div>
          </div>
        ) : (
          <>
            <header className="h-[59px] px-2 sm:px-3 flex items-center gap-2 bg-[#202c33] shrink-0">
              <button
                type="button"
                className="md:hidden p-2 text-[#aebac1] hover:bg-[#2a3942] rounded-full"
                onClick={() => setMobileShowChat(false)}
                aria-label="Volver"
              >
                <ArrowLeft size={22} />
              </button>
              <button
                type="button"
                className="flex items-center gap-3 flex-1 min-w-0 text-left"
                onClick={() => staffMode && setCrmCollapsed(v => !v)}
              >
                <Avatar name={displayName} size={10} />
                <div className="flex-1 min-w-0">
                  <p className="text-[16px] text-[#e9edef] truncate leading-tight">{displayName}</p>
                  <p className="text-[13px] text-[#8696a0] truncate leading-tight">
                    {formatWhatsAppPhone(selectedPhone)}
                    {selectedConversation?.botPaused ? ' · Bot pausado' : ''}
                  </p>
                </div>
              </button>
              <a
                href={`https://wa.me/${selectedPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#aebac1] hover:bg-[#2a3942] rounded-full"
                title="Abrir en WhatsApp"
              >
                <ExternalLink size={20} />
              </a>
              <a
                href={`tel:+${selectedPhone}`}
                className="p-2 text-[#aebac1] hover:bg-[#2a3942] rounded-full"
                title="Llamar"
              >
                <Phone size={20} />
              </a>
            </header>

            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2">
              {displayedMessages.map(msg => {
                const isOutbound = msg.direction === 'outbound';
                return (
                  <div
                    key={msg.id}
                    className={cn(
                      'max-w-[70%] rounded-lg px-3 py-2 relative',
                      isOutbound
                        ? 'bg-[#005c4b] ml-auto'
                        : 'bg-[#202c33]',
                    )}
                  >
                    {msg.replyToPreview && (
                      <div className="text-[11px] text-[#8696a0] border-l-2 border-[#dc2626] pl-2 mb-1 opacity-70">
                        {msg.replyToPreview}
                      </div>
                    )}
                    <p className="text-[14px] text-[#e9edef] whitespace-pre-wrap break-words">
                      {msg.body}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-1">
                      <span className="text-[11px] text-[#8696a0]">
                        {formatMessageTime(msg.createdAt)}
                      </span>
                      {isOutbound && (
                        <CheckCheck size={14} className="text-[#53bdeb]" />
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {canSendFreeText ? (
              <div className="px-2 py-2 bg-[#202c33] flex items-end gap-2">
                {replyTo && (
                  <div className="bg-[#182229] rounded-t-lg px-3 py-2 text-[12px] text-[#8696a0] border-l-2 border-[#dc2626]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate">{replyTo.preview}</span>
                      <button onClick={() => setReplyTo(null)}>
                        <X size={12} />
                      </button>
                    </div>
                  </div>
                )}
                <textarea
                  ref={inputRef}
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Escribe un mensaje..."
                  className="flex-1 bg-[#2a3942] text-[#e9edef] rounded-lg px-3 py-2 text-[14px] resize-none outline-none max-h-32"
                  rows={1}
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={!draft.trim() || sending}
                  className={cn(
                    'p-2 rounded-full transition-colors',
                    draft.trim()
                      ? 'bg-[#dc2626] text-white hover:bg-[#b91c1c]'
                      : 'text-[#8696a0]',
                  )}
                >
                  {sending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                </button>
              </div>
            ) : (
              <div className="px-4 py-3 bg-[#182229] text-center">
                <p className="text-[13px] text-[#8696a0]">
                  La ventana de 24h está cerrada. Solo puedes enviar plantillas desde el panel de Meta.
                </p>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
