import { seoConfig } from '@/lib/seo';

export const WHATSAPP_PREFILL_MESSAGE =
  'Hi EcanTech Team, I visited your website and want to discuss a project.';

export function getWhatsAppHref(message = WHATSAPP_PREFILL_MESSAGE): string {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || seoConfig.business.phone;
  const digits = rawNumber.replace(/[^\d]/g, '');

  if (!digits) {
    return '/#contact';
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
