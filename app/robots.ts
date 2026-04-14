import { MetadataRoute } from 'next';
import { routing } from "@/i18n/routing";
import { BASE_URL } from '@/config/site';
const isStaging = process.env.NEXT_PUBLIC_IS_STAGING === 'true';

export default function robots(): MetadataRoute.Robots {
    if (isStaging) {
        return {
            rules: { userAgent: '*', disallow: '/' },
        };
    }

    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/profile/'],
            },
            // Block AI training bots
            {
                userAgent: ['GPTBot', 'ChatGPT-User', 'CCBot', 'Google-Extended', 'Amazonbot', 'ClaudeBot', 'Bytespider', 'meta-externalagent', 'Applebot-Extended'],
                disallow: '/',
            },
        ],
        sitemap: `${BASE_URL}/sitemap.xml`,
    };
}
