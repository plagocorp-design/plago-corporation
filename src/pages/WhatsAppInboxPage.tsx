import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import AdminWhatsApp from '../components/admin/AdminWhatsApp';

/**
 * WhatsApp Inbox page — full screen WhatsApp Business interface
 */
export default function WhatsAppInboxPage() {
  const [searchParams] = useSearchParams();

  const initialPhone = useMemo(() => {
    const raw = searchParams.get('chat') || searchParams.get('phone');
    return raw?.replace(/\D/g, '') || null;
  }, [searchParams]);

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-[#111b21] overflow-hidden fixed inset-0 z-0">
      <div className="flex-1 min-h-0">
        <AdminWhatsApp fullScreen staffMode initialPhone={initialPhone} />
      </div>
    </div>
  );
}
