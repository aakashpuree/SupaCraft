export const SITE_URL = 'https://supacraft.aakashpuree.com';
export const SITE_NAME = 'SupaCraft';
export const SITE_TITLE = 'SupaCraft — Every investor, free and open';
export const SITE_DESCRIPTION =
  'Search 1,184 investors across 70 countries — free, open source and downloadable. Filter venture funds, angel investors and accelerators by country, sector, stage and check size to find the right investor for your startup.';
export const GITHUB_URL = 'https://github.com/aakashpuree/SupaCraft';
export const GITHUB_REPO = 'aakashpuree/SupaCraft';
export const OG_IMAGE = '/og-image.png';

export const SITE_KEYWORDS = [
  'investors',
  'startup investors',
  'find investors for startup',
  'investor directory',
  'venture capital firms',
  'venture capital database',
  'angel investors',
  'angel network',
  'accelerators',
  'incubators',
  'startup funding',
  'seed funding',
  'pre-seed funding',
  'early stage investors',
  'growth stage investors',
  'startup fundraising',
  'VC list',
  'free investor list',
  'open source investor database',
  'startup grants',
  'startups',
  'SupaCraft',
];

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path = '/',
  image = OG_IMAGE,
  imageAlt = 'SupaCraft — every investor, free and open',
  keywords,
  type = 'website',
  absoluteTitle = false,
}) {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle
    ? title
    : title.includes(SITE_NAME)
      ? title
      : `${title} · ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords?.length ? keywords : SITE_KEYWORDS,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      type,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
