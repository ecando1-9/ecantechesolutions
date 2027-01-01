const FALLBACK_SITE_URL = 'https://ecantechesolutions.vercel.app';
const FALLBACK_LAT = '17.3850';
const FALLBACK_LNG = '78.4867';

const defaultKeywords = [
  'EcanTech E-Solutions',
  'EcanTech',
  'Ecantech Solutions',
  'Ecan Tech E-Solutions',
  'Yuvakiran Reddy',
  'Yuvakiran Reddy developer',
  'software engineering studio India',
  'software development company Hyderabad',
  'custom software development',
  'full-stack developer India',
  'e-commerce development',
  'D2C storefront development',
  'LMS development',
  'course portal development',
  'web application development',
  'Windows desktop application development',
  'business automation solutions',
  'API integrations',
  'DevOps engineer AWS Docker Kubernetes',
  'AWS Amplify deployment',
  'Next.js React developer',
  'Charan Organics platform developer',
  'Charan Organics Academy LMS',
  'elAutoPost LinkedIn automation',
  'eMonitor Windows security',
  'E-Malware offline scanner',
  'eVideoCut Pro',
  'eImage Steganography',
];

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

function parseKeywords(value: string | undefined): string[] {
  if (!value) {
    return defaultKeywords;
  }

  const parsed = value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  return parsed.length > 0 ? Array.from(new Set([...parsed, ...defaultKeywords])) : defaultKeywords;
}

export const seoConfig = {
  siteName: 'EcanTech E-Solutions',
  alternateNames: [
    'EcanTech',
    'Ecantech',
    'EcanTech Solutions',
    'Ecan Tech E-Solutions',
    'EcanTech E Solutions',
    'ecantechesolutions',
    'E-CanTech',
  ],
  founder: {
    name: 'Yuvakiran Reddy',
    alternateNames: [
      'Yuvakiran',
      'Yuva Kiran Reddy',
      'Yuvakiran Reddy EcanTech',
      'Yuvakiran Reddy Developer',
    ],
    jobTitle: 'Founder & Lead Engineer',
  },
  siteUrl: normalizeBaseUrl(process.env.NEXT_PUBLIC_SITE_URL),
  defaultTitle: 'EcanTech E-Solutions | Software Engineering Studio by Yuvakiran Reddy',
  defaultDescription:
    'EcanTech E-Solutions, founded by Yuvakiran Reddy in Hyderabad, India, builds custom software, e-commerce stores, LMS course portals, SaaS apps, Windows tools, API automation, and AWS/Docker/Kubernetes cloud solutions.',
  ogImage:
    'https://res.cloudinary.com/dwnpt7fdp/image/upload/v1767676082/ChatGPT_Image_Nov_17_2025_07_19_54_AM_jxpou0.png',
  locale: 'en_IN',
  keywords: parseKeywords(process.env.NEXT_PUBLIC_SEO_KEYWORDS),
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
    latitude: process.env.NEXT_PUBLIC_BUSINESS_LAT || FALLBACK_LAT,
    longitude: process.env.NEXT_PUBLIC_BUSINESS_LNG || FALLBACK_LNG,
    serviceArea: process.env.NEXT_PUBLIC_BUSINESS_SERVICE_AREA || 'India',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/ecantech-esolutions-436a71383/',
    instagram: 'https://www.instagram.com/ecantech_esolutions/',
    github: 'https://github.com/ecando1-9',
  },
};

export function absoluteUrl(pathname = '/'): string {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${seoConfig.siteUrl}${normalizedPath}`;
}
