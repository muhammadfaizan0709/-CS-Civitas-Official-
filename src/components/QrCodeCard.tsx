import { useEffect, useState } from 'react';
import { Download, ExternalLink, Check } from 'lucide-react';
import { PlatformIcon } from './SocialIcons';
import {
  downloadSingleQrPng,
  generateQrDataUrl,
  type QrDestination,
} from '../utils/qrExport';

interface QrCodeCardProps {
  item: QrDestination;
}

export function QrCodeCard({ item }: QrCodeCardProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setError(null);
    generateQrDataUrl(item.url, 512)
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setError('Unable to generate QR code');
      });
    return () => {
      active = false;
    };
  }, [item.url]);

  async function handleDownload() {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadSingleQrPng(item);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2000);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white p-5 sm:p-6 border border-[#101A33]/8 shadow-[0_8px_28px_-12px_rgba(16,26,51,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1769E8]/30 hover:shadow-[0_14px_34px_-12px_rgba(23,105,232,0.16)]">
      <div>
        {/* Platform Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F7FC] text-[#101A33] border border-[#101A33]/6 transition-colors duration-200 group-hover:bg-[#1769E8] group-hover:text-white">
            <PlatformIcon id={item.id} className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold text-[#101A33] truncate">
              {item.title}
            </h3>
            <p className="text-xs text-[#475569] truncate">{item.subtitle}</p>
          </div>
        </div>

        {/* Clean White QR Container with Proper Quiet Zone */}
        <div className="rounded-xl bg-white p-3 border border-[#101A33]/10 flex items-center justify-center aspect-square">
          {error ? (
            <p className="text-xs text-red-600 text-center px-3">{error}</p>
          ) : qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`Scannable QR code for ${item.title} — ${item.subtitle}`}
              className="w-full h-full object-contain rounded-lg"
            />
          ) : (
            <div
              className="w-full h-full rounded-lg bg-[#F4F7FC]"
              aria-label="Generating QR code"
            />
          )}
        </div>
      </div>

      {/* Functional Actions */}
      <div className="mt-4 pt-4 border-t border-[#101A33]/6 flex items-center gap-2">
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading || !qrDataUrl}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#101A33] px-3.5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1769E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8] disabled:opacity-50 cursor-pointer"
        >
          {downloaded ? (
            <>
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Downloaded</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{downloading ? 'Preparing...' : 'Download QR'}</span>
            </>
          )}
        </button>

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.title} destination in new tab`}
          title={`Open ${item.title}`}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#101A33]/12 bg-white text-[#101A33] transition-colors duration-150 hover:border-[#1769E8] hover:text-[#1769E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8]"
        >
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
