import {ISeoMetadata} from "@/types/seo-metadata";
import {Metadata} from "next";

export const serializeMetadata = (metadata: ISeoMetadata | null | undefined): Metadata => {
    if (!metadata) {
        return {
            title: '',
            description: '',
            keywords: '',
            openGraph: {
                title: '',
                description: '',
            },
            appleWebApp: {
                title: ''
            }
        };
    }

    return {
        title: metadata.pageTitle || '',
        description: metadata.metaDescription || '',
        keywords: metadata.metaKeywords || '',
        openGraph: {
            title: metadata.ogTitle || metadata.pageTitle || '',
            description: metadata.ogDescription || metadata.metaDescription || '',
            images: metadata.ogImageUrl ? [metadata.ogImageUrl] : [],
        },
        appleWebApp: {
            title: metadata.pageTitle || ''
        }
    };
}
