import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { useI18n } from "../i18n/I18nContext";

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { t } = useI18n();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="karam-liquid-pill fixed bottom-4 start-4 z-[9990] flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold text-[#fbf0c4]"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#e7c673]" aria-hidden="true" />
      <span className="truncate">{t.pwa.offlineNotice}</span>
    </div>
  );
}
