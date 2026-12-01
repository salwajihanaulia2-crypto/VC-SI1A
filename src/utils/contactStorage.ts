import { personalInfo } from '../data/portfolioData';

export interface EditableContactChannels {
  email: string;
  phone: string;
  instagram: string;
  linkedin: string;
}

const CONTACT_CHANNELS_STORAGE_KEY = 'salwa_contact_channels_v2';
const LEGACY_LINKEDIN_STORAGE_KEY = 'salwa_linkedin_url_v1';
export const CONTACT_UPDATED_EVENT = 'salwa-contact-updated';

export const defaultContactChannels: EditableContactChannels = {
  email: personalInfo.contact.email,
  phone: personalInfo.contact.phone,
  instagram: personalInfo.contact.instagram,
  linkedin: '',
};

export function loadContactChannels(): EditableContactChannels {
  try {
    const saved = localStorage.getItem(CONTACT_CHANNELS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<EditableContactChannels>;
      return {
        email: parsed.email ?? defaultContactChannels.email,
        phone: parsed.phone ?? defaultContactChannels.phone,
        instagram: parsed.instagram ?? defaultContactChannels.instagram,
        linkedin: parsed.linkedin ?? '',
      };
    }
    const legacyLinkedin = localStorage.getItem(LEGACY_LINKEDIN_STORAGE_KEY);
    if (legacyLinkedin) {
      return { ...defaultContactChannels, linkedin: legacyLinkedin };
    }
  } catch {
    // ignore storage errors
  }
  return { ...defaultContactChannels };
}

export function saveContactChannels(channels: EditableContactChannels): void {
  try {
    localStorage.setItem(CONTACT_CHANNELS_STORAGE_KEY, JSON.stringify(channels));
    window.dispatchEvent(new Event(CONTACT_UPDATED_EVENT));
  } catch {
    // ignore storage errors
  }
}

export function resetContactChannels(): EditableContactChannels {
  try {
    localStorage.removeItem(CONTACT_CHANNELS_STORAGE_KEY);
    localStorage.removeItem(LEGACY_LINKEDIN_STORAGE_KEY);
    window.dispatchEvent(new Event(CONTACT_UPDATED_EVENT));
  } catch {
    // ignore
  }
  return { ...defaultContactChannels };
}

export function normalizePhoneClean(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return personalInfo.contact.phoneClean;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  return digits;
}

export function normalizeInstagramUrl(handleOrUrl: string): string {
  const trimmed = handleOrUrl.trim();
  if (!trimmed) return personalInfo.contact.instagramUrl;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  const handle = trimmed.replace(/^@/, '');
  return `https://instagram.com/${handle}`;
}

export function normalizeLinkedinUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
}
