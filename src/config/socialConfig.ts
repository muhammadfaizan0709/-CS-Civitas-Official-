/**
 * ============================================================================
 * CS CIVITAS — CENTRAL SOCIAL MEDIA & WEBSITE CONFIGURATION
 * ============================================================================
 *
 * HOW TO UPDATE LINKS IN THE FUTURE:
 * 1. Edit any `url`, `handle`, or `description` below and save this file.
 * 2. All social media cards, external buttons, and scannable QR codes on the
 *    website will automatically update to match your changes.
 *
 * NOTE ON WEBSITE QR URL:
 * - Set `CUSTOM_PUBLISHED_URL` below if you attach a custom domain later
 *   (for example: "https://cscivitas.uosahiwal.edu.pk").
 * - Leave `CUSTOM_PUBLISHED_URL` empty ("") to automatically resolve to the
 *   permanent live HTTPS URL (never a temporary development preview URL).
 * ============================================================================
 */

export type PlatformId = 'instagram' | 'tiktok' | 'whatsapp';

export interface SocialPlatformConfig {
  id: PlatformId;
  name: string;
  handle: string;
  url: string;
  description: string;
  ctaLabel: string;
  qrSubtitle: string;
  accentHex: string;
}

export const ORGANIZATION_INFO = {
  name: 'CS CIVITAS',
  institution: 'University of Sahiwal',
  tagline: 'Connecting Minds, Building Futures.',
  intro:
    'A community of students at the University of Sahiwal. Stay connected with us and be part of our journey',
  copyrightYear: 2026,
} as const;

/**
 * Optional: Set a custom permanent domain here when available (with https://).
 * Leave as "" to use the permanent published deployment URL automatically.
 */
export const CUSTOM_PUBLISHED_URL = '';

/**
 * Permanent shared/published fallback URL for the live portal.
 */
const DEFAULT_PUBLISHED_URL =
  'https://ais-pre-flyujahtg2p3hxenf4t42v-26640200807.asia-southeast1.run.app';

/**
 * Resolves the permanent public website URL for the "Main Website" QR code.
 * Never returns a temporary dev-preview or localhost URL when a published
 * URL is available.
 */
export function getPublishedWebsiteUrl(): string {
  const custom = CUSTOM_PUBLISHED_URL.trim().replace(/\/+$/, '');
  if (custom) {
    return custom;
  }

  if (typeof window !== 'undefined') {
    const { origin, hostname, protocol } = window.location;
    if (hostname.startsWith('ais-dev-')) {
      return origin.replace('://ais-dev-', '://ais-pre-');
    }
    if (
      protocol === 'https:' &&
      hostname !== 'localhost' &&
      hostname !== '127.0.0.1'
    ) {
      return origin;
    }
  }

  return DEFAULT_PUBLISHED_URL;
}

/**
 * Official CS CIVITAS Social Media Platforms.
 * Edit URLs, handles, or descriptions right here to update the entire site.
 */
export const SOCIAL_PLATFORMS: SocialPlatformConfig[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@cscivitas_official',
    url: 'https://www.instagram.com/cscivitas_official?cnvx=MThtbDFubXR1eWI0Ng==',
    description:
      'Event highlights, campus workshops, society announcements, and visual stories from the Department of Computer Science.',
    ctaLabel: 'Follow on Instagram',
    qrSubtitle: '@cscivitas_official',
    accentHex: '#E1306C',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@cs.civitas',
    url: 'https://www.tiktok.com/@cs.civitas?_r=1&_t=ZN-9CHn67umhU6',
    description:
      'Short-form tech reels, student life moments, coding culture, and behind-the-scenes clips from University of Sahiwal.',
    ctaLabel: 'Follow on TikTok',
    qrSubtitle: '@cs.civitas',
    accentHex: '#101A33',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Channel',
    handle: 'CS CIVITAS Official Channel',
    url: 'https://whatsapp.com/channel/0029VbEHcmBKWEKxI4MiBs3z',
    description:
      'Instant official broadcasts for seminar schedules, competition registrations, and important CS student notices.',
    ctaLabel: 'Join WhatsApp Channel',
    qrSubtitle: 'Official Broadcast Channel',
    accentHex: '#25D366',
  },
];
