import { useMemo, useState } from 'react';
import {
  ArrowDown,
  Archive,
  Check,
  Download,
  FileImage,
  QrCode,
} from 'lucide-react';
import { CivitasLogo, downloadOfficialLogo } from './components/CivitasLogo';
import { QrCodeCard } from './components/QrCodeCard';
import { SocialCard } from './components/SocialCard';
import {
  ORGANIZATION_INFO,
  SOCIAL_PLATFORMS,
} from './config/socialConfig';
import {
  downloadAllQrZip,
  downloadQrCollectionPoster,
  type QrDestination,
} from './utils/qrExport';

export default function App() {
  const qrDestinations: QrDestination[] = useMemo(
    () =>
      SOCIAL_PLATFORMS.map((platform) => ({
        id: platform.id,
        title: platform.name,
        subtitle: platform.qrSubtitle,
        url: platform.url,
        filenameSlug: platform.id,
      })),
    []
  );

  const [zipLoading, setZipLoading] = useState(false);
  const [zipDone, setZipDone] = useState(false);
  const [posterLoading, setPosterLoading] = useState(false);
  const [posterDone, setPosterDone] = useState(false);
  const [logoExporting, setLogoExporting] = useState<string | null>(null);

  async function handleDownloadZip() {
    if (zipLoading) return;
    setZipLoading(true);
    try {
      await downloadAllQrZip(qrDestinations);
      setZipDone(true);
      setTimeout(() => setZipDone(false), 2200);
    } finally {
      setZipLoading(false);
    }
  }

  async function handleDownloadPoster() {
    if (posterLoading) return;
    setPosterLoading(true);
    try {
      await downloadQrCollectionPoster(qrDestinations);
      setPosterDone(true);
      setTimeout(() => setPosterDone(false), 2200);
    } finally {
      setPosterLoading(false);
    }
  }

  async function handleLogoDownload(mode: 'transparent-png' | 'white-png') {
    setLogoExporting(mode);
    try {
      await downloadOfficialLogo(mode);
    } finally {
      setLogoExporting(null);
    }
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F4F7FC] text-[#101A33]">
      {/* Header — 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-[#101A33]/8">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Exact Official Brand Logo */}
          <a
            href="#top"
            aria-label="CS CIVITAS Home"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769E8] rounded-md"
          >
            <CivitasLogo surface="transparent" className="h-11 sm:h-12 w-auto" />
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#475569]"
          >
            <a
              href="#channels"
              className="whitespace-nowrap shrink-0 hover:text-[#101A33] hover:underline underline-offset-8 decoration-[#1769E8] decoration-2 transition-colors"
            >
              Social Channels
            </a>
            <a
              href="#qr-codes"
              className="whitespace-nowrap shrink-0 hover:text-[#101A33] hover:underline underline-offset-8 decoration-[#1769E8] decoration-2 transition-colors"
            >
              QR Codes
            </a>
            <a
              href="#brand-logo"
              className="whitespace-nowrap shrink-0 hover:text-[#101A33] hover:underline underline-offset-8 decoration-[#1769E8] decoration-2 transition-colors"
            >
              Brand Logo
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href="#qr-codes"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1769E8] px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#101A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8]"
            >
              <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Scan &amp; Connect</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* A. Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4F7FC] to-[#EBF2FD] border-b border-[#101A33]/8">
          {/* Subtle Architectural Blue Gradient Glow & Hairline Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div
              className="absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(49,139,255,0.28) 0%, rgba(23,105,232,0.12) 48%, rgba(244,247,252,0) 75%)',
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(16,26,51,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,26,51,0.035) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
                maskImage:
                  'radial-gradient(ellipse 75% 70% at 50% 35%, black 20%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 75% 70% at 50% 35%, black 20%, transparent 100%)',
              }}
            />
          </div>

          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center">
            {/* Exact Official CS CIVITAS Logo */}
            <div className="animate-enter mx-auto mb-7 sm:mb-9 w-60 sm:w-72 md:w-80">
              <CivitasLogo
                surface="transparent"
                className="w-full h-auto mx-auto"
              />
            </div>

            {/* Institutional Subtitle */}
            <p className="animate-enter-delay-1 text-sm sm:text-base font-semibold tracking-wide text-[#1769E8] mb-3">
              {ORGANIZATION_INFO.institution}
            </p>

            {/* Primary Heading */}
            <h1
              className="animate-enter-delay-1 font-display font-extrabold tracking-tight text-[#101A33] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.08 }}
            >
              {ORGANIZATION_INFO.name}
            </h1>

            {/* Official Tagline */}
            <p className="animate-enter-delay-2 mt-3 font-display text-lg sm:text-xl font-semibold text-[#101A33]/85">
              {ORGANIZATION_INFO.tagline}
            </p>

            {/* Introduction */}
            <p className="animate-enter-delay-2 mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#475569]">
              {ORGANIZATION_INFO.intro}
            </p>

            {/* Hero Actions */}
            <div className="animate-enter-delay-3 mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#channels"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#101A33] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1769E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8] shadow-[0_10px_24px_-8px_rgba(16,26,51,0.35)]"
              >
                <span>Connect on Social Media</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#qr-codes"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#101A33] border border-[#101A33]/12 whitespace-nowrap transition-colors duration-150 hover:border-[#1769E8] hover:text-[#1769E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8]"
              >
                <QrCode className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>View Scannable QR Codes</span>
              </a>
            </div>
          </div>
        </section>

        {/* B. Official Social Media Section */}
        <section
          id="channels"
          className="scroll-mt-20 py-16 sm:py-22 bg-[#F4F7FC]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-xs sm:text-sm font-semibold text-[#1769E8] mb-2">
                Official Community Platforms <span aria-hidden="true">·</span> {ORGANIZATION_INFO.institution}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101A33] text-balance">
                Follow CS CIVITAS Online
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                Stay informed on workshops, coding competitions, department updates, and student initiatives through our three official channels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SOCIAL_PLATFORMS.map((platform) => (
                <SocialCard key={platform.id} platform={platform} />
              ))}
            </div>
          </div>
        </section>

        {/* C. Dedicated QR Code Section */}
        <section
          id="qr-codes"
          className="scroll-mt-20 py-16 sm:py-24 bg-white border-y border-[#101A33]/8"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-semibold text-[#1769E8] mb-2">
                  Instant Campus &amp; Event Sharing
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#101A33] text-balance">
                  SCAN &amp; CONNECT WITH US
                </h2>
                <p className="mt-3 text-base text-[#475569] leading-relaxed">
                  Point any smartphone camera at a QR code below to open our official social media profiles. Download individual codes or export the full print-ready set.
                </p>
              </div>

              {/* Practical Complete Collection Downloads */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadZip}
                  disabled={zipLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1769E8] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#101A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8] disabled:opacity-60 cursor-pointer"
                >
                  {zipDone ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>ZIP Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Archive className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {zipLoading ? 'Building ZIP...' : 'Download All (.ZIP)'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPoster}
                  disabled={posterLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#101A33]/14 bg-[#F4F7FC] px-4 py-2.5 text-sm font-semibold text-[#101A33] whitespace-nowrap transition-colors duration-150 hover:border-[#1769E8] hover:text-[#1769E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E8] disabled:opacity-60 cursor-pointer"
                >
                  {posterDone ? (
                    <>
                      <Check className="w-4 h-4 shrink-0 text-[#1769E8]" aria-hidden="true" />
                      <span>Poster Saved</span>
                    </>
                  ) : (
                    <>
                      <FileImage className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {posterLoading ? 'Rendering...' : 'Download Print Sheet'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {qrDestinations.map((item) => (
                <QrCodeCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* D. Official Brand Logo & Downloads */}
        <section
          id="brand-logo"
          className="scroll-mt-20 py-16 sm:py-22 bg-[#F4F7FC]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs sm:text-sm font-semibold text-[#1769E8] mb-2">
                Official Brand Identity
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101A33] text-balance">
                Official CS CIVITAS Logo
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                Download high-resolution editions of the official CS CIVITAS logo for event posters, banners, presentations, and society publications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Transparent PNG Card */}
              <div className="rounded-2xl bg-white p-6 sm:p-8 border border-[#101A33]/8 flex flex-col justify-between">
                <div className="flex items-center justify-center rounded-xl bg-[#F4F7FC] border border-[#101A33]/6 py-10 px-6">
                  <CivitasLogo surface="transparent" className="w-60 h-auto" />
                </div>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#101A33]">
                      Transparent Background Edition
                    </h3>
                    <p className="text-xs text-[#475569] mt-0.5">
                      High-resolution 2400px PNG for websites and posters
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLogoDownload('transparent-png')}
                    disabled={logoExporting === 'transparent-png'}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#101A33] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#1769E8] transition-colors cursor-pointer shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {logoExporting === 'transparent-png'
                        ? 'Preparing...'
                        : 'Download Transparent PNG'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Clean White Background Card */}
              <div className="rounded-2xl bg-white p-6 sm:p-8 border border-[#101A33]/8 flex flex-col justify-between">
                <div className="flex items-center justify-center rounded-xl bg-white border border-[#101A33]/10 py-10 px-6">
                  <CivitasLogo surface="solid" className="w-60 h-auto" />
                </div>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#101A33]">
                      Classic White Background Edition
                    </h3>
                    <p className="text-xs text-[#475569] mt-0.5">
                      High-resolution 2400px PNG for print and social media
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLogoDownload('white-png')}
                    disabled={logoExporting === 'white-png'}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#101A33]/14 bg-white px-4 py-2.5 text-xs font-semibold text-[#101A33] whitespace-nowrap hover:border-[#1769E8] hover:text-[#1769E8] transition-colors cursor-pointer shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {logoExporting === 'white-png'
                        ? 'Preparing...'
                        : 'Download White PNG'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* E. Minimal Professional Footer */}
      <footer className="bg-[#101A33] text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/12">
            <div>
              <div className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 mb-4">
                <CivitasLogo surface="solid" className="h-11 w-auto" />
              </div>
              <p className="font-display text-base font-semibold text-white">
                {ORGANIZATION_INFO.name} <span aria-hidden="true">·</span>{' '}
                {ORGANIZATION_INFO.institution}
              </p>
              <p className="mt-1 text-sm text-white/75">
                &ldquo;{ORGANIZATION_INFO.tagline}&rdquo;
              </p>
            </div>

            <nav
              aria-label="Official Social Links"
              className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-white/80"
            >
              {SOCIAL_PLATFORMS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#318BFF] transition-colors whitespace-nowrap"
                >
                  {platform.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/60">
            <p>
              &copy; {ORGANIZATION_INFO.copyrightYear} {ORGANIZATION_INFO.name} —{' '}
              {ORGANIZATION_INFO.institution}. All rights reserved.
            </p>
            <p>Department of Computer Science Student Society</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
