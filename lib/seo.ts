const FALLBACK_SITE_URL = 'https://ecantechesolutions.vercel.app';

function normalizeBaseUrl(url: string | undefined): string {
  if (!url) {
    return FALLBACK_SITE_URL;
  }

  try {
    const parsed = new URL(url);
    return parsed.origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const seoConfig = {
  siteName: 'EcanTech E-Solutions',
  siteUrl: normalizeBaseUrl(process.env.NEXT_PUBLIC_SITE_URL),
  defaultTitle: 'EcanTech E-Solutions | Web Development Company',
  defaultDescription:
    'Web development, business websites, and scalable web applications for startups and growing companies.',
  ogImage:
    'https://res.cloudinary.com/dwnpt7fdp/image/upload/v1767676082/ChatGPT_Image_Nov_17_2025_07_19_54_AM_jxpou0.png',
  locale: 'en_IN',
  business: {
    type: 'ProfessionalService',
    phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+91 8897337784',
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'ecando976@gmail.com',
    streetAddress: process.env.NEXT_PUBLIC_BUSINESS_STREET || '',
    city: process.env.NEXT_PUBLIC_BUSINESS_CITY || 'Hyderabad',
    region: process.env.NEXT_PUBLIC_BUSINESS_REGION || 'Telangana',
    regionCode: process.env.NEXT_PUBLIC_BUSINESS_REGION_CODE || 'TG',
    postalCode: process.env.NEXT_PUBLIC_BUSINESS_POSTAL_CODE || '',
    countryCode: process.env.NEXT_PUBLIC_BUSINESS_COUNTRY_CODE || 'IN',
    countryName: process.env.NEXT_PUBLIC_BUSINESS_COUNTRY_NAME || 'India',
    latitude: process.env.NEXT_PUBLIC_BUSINESS_LAT || '',
    longitude: process.env.NEXT_PUBLIC_BUSINESS_LNG || '',
    serviceArea: process.env.NEXT_PUBLIC_BUSINESS_SERVICE_AREA || 'India',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/ecantech-esolutions-436a71383/',
    instagram: 'https://www.instagram.com/ecantech_esolutions/',
  },
};

export function absoluteUrl(pathname = '/'): string {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${seoConfig.siteUrl}${normalizedPath}`;
}
