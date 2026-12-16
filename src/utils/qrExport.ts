import QRCode from 'qrcode';
import JSZip from 'jszip';
import { getTransparentOfficialLogoDataUrl } from '../components/CivitasLogo';
import type { PlatformId } from '../config/socialConfig';

export interface QrDestination {
  id: PlatformId | 'website';
  title: string;
  subtitle: string;
  url: string;
  filenameSlug: string;
}

/**
 * Generates a high-contrast, scannable QR code data URL with a generous quiet zone.
 */
export async function generateQrDataUrl(url: string, width = 512): Promise<string> {
  return QRCode.toDataURL(url, {
    width,
    margin: 4,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#101A33',
      light: '#FFFFFF',
    },
  });
}

/**
 * Renders a crisp, high-resolution individual QR card PNG (1024x1240)
 * with generous white quiet zone, platform title, handle, and CS CIVITAS mark.
 */
async function renderIndividualQrBlob(item: QrDestination): Promise<Blob> {
  const width = 1024;
  const height = 1240;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Clean white background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Subtle navy top accent line
  ctx.fillStyle = '#1769E8';
  ctx.fillRect(0, 0, width, 14);

  // Header label
  ctx.fillStyle = '#101A33';
  ctx.font = '700 42px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(item.title, width / 2, 108);

  ctx.fillStyle = '#475569';
  ctx.font = '500 26px "DM Sans", system-ui, sans-serif';
  ctx.fillText(item.subtitle, width / 2, 154);

  // Generate crisp QR on offscreen canvas
  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, item.url, {
    width: 780,
    margin: 4,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#101A33',
      light: '#FFFFFF',
    },
  });

  // Draw QR code centered with clean frame
  const qrSize = 780;
  const qrX = (width - qrSize) / 2;
  const qrY = 200;

  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 3;
  ctx.strokeRect(qrX - 16, qrY - 16, qrSize + 32, qrSize + 32);
  ctx.drawImage(qrCanvas, qrX, qrY, qrSize, qrSize);

  // Footer attribution
  ctx.fillStyle = '#101A33';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('CS CIVITAS — University of Sahiwal', width / 2, 1086);

  ctx.fillStyle = '#1769E8';
  ctx.font = '500 22px "DM Sans", system-ui, sans-serif';
  ctx.fillText('Connecting Minds, Building Futures.', width / 2, 1130);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to export QR PNG'));
    }, 'image/png');
  });
}

export async function downloadSingleQrPng(item: QrDestination): Promise<void> {
  const blob = await renderIndividualQrBlob(item);
  triggerBlobDownload(blob, `cs-civitas-qr-${item.filenameSlug}.png`);
}

/**
 * Bundles all QR codes into a single ZIP file with a plain-text URL index.
 */
export async function downloadAllQrZip(items: QrDestination[]): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('cs-civitas-qr-codes');
  if (!folder) return;

  await Promise.all(
    items.map(async (item) => {
      const blob = await renderIndividualQrBlob(item);
      folder.file(`cs-civitas-qr-${item.filenameSlug}.png`, blob);
    })
  );

  const readmeLines = [
    'CS CIVITAS — University of Sahiwal',
    'Official QR Code Collection',
    '====================================',
    '',
    ...items.map((item) => `${item.title} (${item.subtitle}):\n${item.url}\n`),
  ];
  folder.file('official-links.txt', readmeLines.join('\n'));

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(zipBlob, 'cs-civitas-qr-collection.zip');
}

/**
 * Generates a print-ready 2x2 collection poster PNG containing the official
 * CS CIVITAS logo, heading, and all 4 high-contrast scannable QR codes.
 */
export async function downloadQrCollectionPoster(items: QrDestination[]): Promise<void> {
  const width = 2000;
  const height = 2500;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // Clean off-white paper canvas
  ctx.fillStyle = '#F4F7FC';
  ctx.fillRect(0, 0, width, height);

  // Top deep navy brand bar
  ctx.fillStyle = '#101A33';
  ctx.fillRect(0, 0, width, 24);

  // Draw exact official CS CIVITAS logo centered at top
  const logoDataUrl = await getTransparentOfficialLogoDataUrl();
  const logoImg = new Image();
  logoImg.crossOrigin = 'anonymous';
  await new Promise<void>((resolve, reject) => {
    logoImg.onload = () => resolve();
    logoImg.onerror = () => reject(new Error('Failed to load official logo'));
    logoImg.src = logoDataUrl;
  });
  const logoW = 460;
  const logoH = Math.round((logoImg.naturalHeight / logoImg.naturalWidth) * logoW);
  const logoY = Math.max(70, 220 - Math.round(logoH / 2));
  ctx.drawImage(logoImg, (width - logoW) / 2, logoY, logoW, logoH);

  // Poster Heading
  ctx.fillStyle = '#101A33';
  ctx.font = '800 58px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SCAN & CONNECT WITH US', width / 2, 470);

  ctx.fillStyle = '#475569';
  ctx.font = '500 32px "DM Sans", system-ui, sans-serif';
  ctx.fillText(
    'Official Computer Science Society  ·  University of Sahiwal',
    width / 2,
    528
  );

  // Balanced QR Grid (2 on top, 3rd centered on bottom when 3 items)
  const cardW = 780;
  const cardH = 820;
  const gapX = 90;
  const gapY = 80;
  const startX = (width - (cardW * 2 + gapX)) / 2;
  const startY = 600;
  const visibleItems = items.slice(0, 4);

  for (let i = 0; i < visibleItems.length; i++) {
    const item = visibleItems[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const isCenteredSingle = visibleItems.length === 3 && i === 2;
    const x = isCenteredSingle
      ? (width - cardW) / 2
      : startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    // Card white surface + border
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, x, y, cardW, cardH, 28);
    ctx.fill();
    ctx.strokeStyle = '#DCE4F2';
    ctx.lineWidth = 3;
    roundRect(ctx, x, y, cardW, cardH, 28);
    ctx.stroke();

    // QR Code canvas
    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, item.url, {
      width: 560,
      margin: 4,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#101A33',
        light: '#FFFFFF',
      },
    });
    ctx.drawImage(qrCanvas, x + (cardW - 560) / 2, y + 54, 560, 560);

    // Card Title & Handle
    ctx.fillStyle = '#101A33';
    ctx.font = '700 38px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.title, x + cardW / 2, y + 686);

    ctx.fillStyle = '#1769E8';
    ctx.font = '500 26px "DM Sans", system-ui, sans-serif';
    ctx.fillText(item.subtitle, x + cardW / 2, y + 736);
  }

  // Bottom Tagline
  ctx.fillStyle = '#101A33';
  ctx.font = '600 30px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Connecting Minds, Building Futures.', width / 2, 2405);

  const posterBlob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to create collection poster'));
    }, 'image/png');
  });
  triggerBlobDownload(posterBlob, 'cs-civitas-qr-poster.png');
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
