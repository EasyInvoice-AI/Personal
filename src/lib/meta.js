// Share metadata for a single page. Next.js replaces (does not merge) the
// layout's openGraph and twitter objects, so the share image is repeated here.
export const SITE_URL = 'https://yousufimran.com';
export const SHARE_IMAGE = `${SITE_URL}/avatar_links_sketch.png`;

export function pageMetadata({ title, description, path, type = 'article' }) {
  return {
    title: `${title} | Yousuf Imran`,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, type, url: path, images: [SHARE_IMAGE] },
    twitter: { card: 'summary', title, description, images: [SHARE_IMAGE] },
  };
}

// Metadata for an essay page, from its entry in src/content/essays.js.
export function essayMetadata(essays, href) {
  const e = essays.find((x) => x.href === href);
  return pageMetadata({ title: e.title, description: e.opening.replace(/[“”]/g, '').slice(0, 160), path: href });
}
