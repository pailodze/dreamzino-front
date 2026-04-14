import { MetadataRoute } from 'next';
import { BASE_URL } from '@/config/site';

const locales = ['en', 'es', 'ae', 'de', 'fr', 'it', 'ja', 'pl', 'pt', 'ru', 'zh', 'da'];

// Static pages that exist for all locales
const staticPages = [
    '',           // home
    '/vip-club',
    '/wheel',
    '/sportsbook',
    '/starter-pack',
    '/favorites',
];

// Game categories
const categories = [
    'slots',
    'live-casino',
    'table-games',
    'crash-games',
    'instant-games',
    'provably-fair',
    'new-games',
    'popular',
];

// Generate sitemap index entries for each locale
export function generateSitemaps() {
    return locales.map((locale) => ({ id: locale }));
}

export default async function sitemap(props: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
    const locale = await props.id;
    const sitemapEntries: MetadataRoute.Sitemap = [];

    // Static pages
    for (const page of staticPages) {
        sitemapEntries.push({
            url: `${BASE_URL}/${locale}${page}`,
            lastModified: new Date(),
            changeFrequency: page === '' ? 'daily' : 'weekly',
            priority: page === '' ? 1.0 : 0.8,
        });
    }

    // Category pages
    for (const category of categories) {
        sitemapEntries.push({
            url: `${BASE_URL}/${locale}/${category}`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        });
    }

    return sitemapEntries;
}
