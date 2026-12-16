import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { SocialPlatformConfig } from '../config/socialConfig';
import { PlatformIcon } from './SocialIcons';

interface SocialCardProps {
  platform: SocialPlatformConfig;
}

export function SocialCard({ platform }: SocialCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(platform.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(false);
    }
  }

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 border border-[#101A33]/8 shadow-[0_10px_32px_-14px_rgba(16,26,51,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-[#1769E8]/35 hover:shadow-[0_18px_40px_-14px_rgba(23,105,232,0.18)]">
      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F7FC] text-[#101A33] border border-[#101A33]/8 transition-colors duration-200 group-hover:bg-[#1769E8] group-hover:text-white">
            <PlatformIcon id={platform.id} className="w-6 h-6" />
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label={`Copy ${platform.name} URL`}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F4F7FC] hover:text-[#101A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8] cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1769E8]" aria-hidden="true" />
                <span className="text-[#1769E8]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </button>
        </div>

        <p className="text-xs font-medium text-[#1769E8] mb-1.5">
          Official Account <span aria-hidden="true">·</span> {platform.handle}
        </p>

        <h3 className="font-display text-xl font-bold text-[#101A33] tracking-tight mb-2.5">
          {platform.name}
        </h3>

        <p className="text-sm leading-relaxed text-[#475569]">
          {platform.description}
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-[#101A33]/6">
        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#101A33] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1769E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8]"
        >
          <span>{platform.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
