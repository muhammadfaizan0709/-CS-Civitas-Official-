import { useEffect, useState } from 'react';

export const OFFICIAL_LOGO_PATH = '/assets/aistudio/IMG-20261217-WA0006_bc7668d9.jpg';

let cachedTransparentLogoPromise: Promise<string> | null = null;

/**
 * Loads the official uploaded CS CIVITAS logo, crops excess outer margin,
 * and removes the pure white backdrop with smooth anti-aliased edge feathering
 * so the exact original mark renders cleanly on any light surface.
 */
export function getTransparentOfficialLogoDataUrl(): Promise<string> {
  if (cachedTransparentLogoPromise) {
    return cachedTransparentLogoPromise;
  }

  cachedTransparentLogoPromise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const srcCanvas = document.createElement('canvas');
        srcCanvas.width = w;
        srcCanvas.height = h;
        const srcCtx = srcCanvas.getContext('2d');
        if (!srcCtx) {
          resolve(OFFICIAL_LOGO_PATH);
          return;
        }

        srcCtx.drawImage(img, 0, 0);
        const imageData = srcCtx.getImageData(0, 0, w, h);
        const data = imageData.data;

        let minX = w;
        let minY = h;
        let maxX = 0;
        let maxY = 0;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];

            // Perceived luminance & max channel distance from white
            const minChannel = Math.min(r, g, b);
            const avg = (r + g + b) / 3;

            if (avg >= 248 && minChannel >= 244) {
              data[idx + 3] = 0;
            } else if (avg > 215 && minChannel > 205) {
              // Smooth anti-aliased edge feathering
              const alphaRatio = Math.max(0, Math.min(1, (248 - avg) / (248 - 215)));
              data[idx + 3] = Math.round(alphaRatio * 255);
            }

            if (data[idx + 3] > 20) {
              if (x < minX) minX = x;
              if (y < minY) minY = y;
              if (x > maxX) maxX = x;
              if (y > maxY) maxY = y;
            }
          }
        }

        srcCtx.putImageData(imageData, 0, 0);

        if (maxX <= minX || maxY <= minY) {
          resolve(OFFICIAL_LOGO_PATH);
          return;
        }

        const pad = 12;
        const cropX = Math.max(0, minX - pad);
        const cropY = Math.max(0, minY - pad);
        const cropW = Math.min(w - cropX, maxX - minX + 1 + pad * 2);
        const cropH = Math.min(h - cropY, maxY - minY + 1 + pad * 2);

        const outCanvas = document.createElement('canvas');
        outCanvas.width = cropW;
        outCanvas.height = cropH;
        const outCtx = outCanvas.getContext('2d');
        if (!outCtx) {
          resolve(OFFICIAL_LOGO_PATH);
          return;
        }

        outCtx.drawImage(srcCanvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
        resolve(outCanvas.toDataURL('image/png'));
      } catch {
        resolve(OFFICIAL_LOGO_PATH);
      }
    };
    img.onerror = () => resolve(OFFICIAL_LOGO_PATH);
    img.src = OFFICIAL_LOGO_PATH;
  });

  return cachedTransparentLogoPromise;
}

export interface CivitasLogoProps {
  className?: string;
  /** Keep 'transparent' for seamless blending over light backgrounds, or 'solid' for crisp white card display */
  surface?: 'transparent' | 'solid';
}

/**
 * Displays the exact official CS CIVITAS logo uploaded by the organization.
 */
export function CivitasLogo({
  className = '',
  surface = 'transparent',
}: CivitasLogoProps) {
  const [transparentSrc, setTransparentSrc] = useState<string | null>(null);

  useEffect(() => {
    if (surface !== 'transparent') return;
    let active = true;
    getTransparentOfficialLogoDataUrl().then((url) => {
      if (active && url.startsWith('data:image/png')) {
        setTransparentSrc(url);
      }
    });
    return () => {
      active = false;
    };
  }, [surface]);

  const src = surface === 'transparent' && transparentSrc ? transparentSrc : OFFICIAL_LOGO_PATH;

  return (
    <img
      src={src}
      alt="CS CIVITAS — University of Sahiwal Official Logo"
      referrerPolicy="no-referrer"
      className={`select-none object-contain ${
        surface === 'transparent' && !transparentSrc ? 'mix-blend-multiply' : ''
      } ${className}`}
    />
  );
}

/**
 * Downloads the exact official CS CIVITAS logo in high-resolution PNG
 * (transparent background or crisp white background).
 */
export async function downloadOfficialLogo(
  mode: 'transparent-png' | 'white-png'
): Promise<void> {
  const sourceUrl =
    mode === 'transparent-png'
      ? await getTransparentOfficialLogoDataUrl()
      : OFFICIAL_LOGO_PATH;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Unable to load official logo'));
    img.src = sourceUrl;
  });

  const targetWidth = 2400;
  const targetHeight = Math.round((img.naturalHeight / img.naturalWidth) * targetWidth);
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (mode === 'white-png') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  } else {
    ctx.clearRect(0, 0, targetWidth, targetHeight);
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png')
  );
  if (!blob) return;

  const downloadUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = downloadUrl;
  a.download =
    mode === 'transparent-png'
      ? 'cs-civitas-official-logo-transparent.png'
      : 'cs-civitas-official-logo-white.png';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
}
