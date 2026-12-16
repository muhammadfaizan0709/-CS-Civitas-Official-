import type { SVGProps } from 'react';
import { Globe } from 'lucide-react';
import type { PlatformId } from '../config/socialConfig';

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle
        cx="12"
        cy="12"
        r="4.25"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M16.82 3.25c.35 1.98 1.56 3.55 3.43 4.24v2.92a7.56 7.56 0 0 1-3.43-.96v5.72a5.83 5.83 0 1 1-5.83-5.83c.36 0 .71.04 1.05.1v3a2.88 2.88 0 1 0 1.88 2.73V3.25h2.9Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2.5a9.42 9.42 0 0 0-8.17 14.1L2.6 21.34l4.86-1.26A9.44 9.44 0 1 0 12.04 2.5Zm0 17.18a7.72 7.72 0 0 1-3.94-1.08l-.28-.17-2.88.75.77-2.8-.18-.29a7.73 7.73 0 1 1 6.51 3.59Zm4.24-5.78c-.23-.12-1.37-.68-1.58-.75-.21-.08-.37-.12-.52.11-.16.23-.6.75-.74.91-.13.15-.27.17-.5.06-.23-.12-.98-.36-1.86-1.15a6.94 6.94 0 0 1-1.29-1.6c-.14-.23-.02-.36.1-.47.1-.1.23-.27.35-.41.11-.13.15-.23.23-.39.08-.15.04-.29-.02-.41-.06-.11-.52-1.26-.72-1.72-.19-.45-.38-.39-.52-.4h-.44c-.16 0-.41.06-.62.29-.22.23-.82.8-.82 1.95 0 1.15.84 2.26.95 2.42.12.15 1.65 2.52 4 3.53.56.24 1 .39 1.34.49.56.18 1.07.15 1.47.09.45-.07 1.37-.56 1.56-1.1.2-.54.2-1 .14-1.1-.06-.1-.21-.16-.44-.27Z" />
    </svg>
  );
}

export function PlatformIcon({
  id,
  className = 'w-6 h-6',
}: {
  id: PlatformId | 'website';
  className?: string;
}) {
  switch (id) {
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'tiktok':
      return <TikTokIcon className={className} />;
    case 'whatsapp':
      return <WhatsAppIcon className={className} />;
    case 'website':
      return <Globe className={className} strokeWidth={1.85} aria-hidden="true" />;
  }
}
