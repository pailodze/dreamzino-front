import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";
import { decodeJwt } from "jose";
import { PRIVATE_ROUTES } from "@/shared/constants/private.routes";
import { INGRESS_HEADERS } from "@/shared/constants/vercel";
import { API_CONFIG } from "@/config/config";
import { detectDevice } from "@/shared/utils/detect-device/detect-device";

let cachedMaintenanceStatus: boolean = false;
let cachedMaintenanceAt = 0;
const MAINTENANCE_TTL = 30_000; // 30 seconds

const checkMaintenanceStatus = async (): Promise<boolean> => {
    const now = Date.now();
    if (now - cachedMaintenanceAt < MAINTENANCE_TTL) {
        return cachedMaintenanceStatus;
    }
    try {
        const headers: Record<string, string> = {};
        if (process.env.WAF_BYPASS_SECRET) {
            headers['X-WAF-Bypass'] = process.env.WAF_BYPASS_SECRET;
        }
        const response = await fetch(`${API_CONFIG.apiUrl}/maintenance`, {
            cache: 'no-store',
            signal: AbortSignal.timeout(3000),
            headers,
        });
        if (!response.ok) {
            await response.text();
            cachedMaintenanceStatus = false;
            cachedMaintenanceAt = now;
            return false;
        }
        const data = await response.json();
        cachedMaintenanceStatus = data?.data.enabled === true;
        cachedMaintenanceAt = now;
        return cachedMaintenanceStatus;
    } catch {
        cachedMaintenanceStatus = false;
        cachedMaintenanceAt = now;
        return false;
    }
};

export default async function middleware(req: NextRequest) {
    const handleI18NRouting = createMiddleware(routing);
    const pathname = req.nextUrl.pathname;

    const isMaintenancePage = pathname.includes('/maintenance');

    if (!isMaintenancePage) {
        const isMaintenanceEnabled = await checkMaintenanceStatus();
        if (isMaintenanceEnabled) {
            const locale = pathname.split('/')[1] || 'en';
            return NextResponse.redirect(new URL(`/${locale}/maintenance`, req.url));
        }
    }

    if (isMaintenancePage) {
        const isMaintenanceEnabled = await checkMaintenanceStatus();
        if (!isMaintenanceEnabled) {
            const locale = pathname.split('/')[1] || 'en';
            return NextResponse.redirect(new URL(`/${locale}`, req.url));
        }
    }

    // Redirect mobile users from /game/[slug] to /game/[slug]/play
    const userAgent = req.headers.get("user-agent") || "";
    const { isMobile } = detectDevice(userAgent);
    const gamePageMatch = pathname.match(/^\/([a-z]{2})\/game\/([^/]+)$/);

    if (isMobile && gamePageMatch) {
        const [, locale, slug] = gamePageMatch;
        return NextResponse.redirect(new URL(`/${locale}/game/${slug}/play`, req.url));
    }

    const isPrivateRoute = PRIVATE_ROUTES.some((route) => {
        const splittedRoutePathname = pathname.split("/");
        splittedRoutePathname.shift();
        const routePathname = splittedRoutePathname.join("/");
        return route.shouldBeExact
            ? routePathname === `/${route.path}`
            : route.path.startsWith(pathname) ||
            route.path === routePathname ||
            routePathname.endsWith(route.path);
    });
    const userIpAddress =
        req.headers.get(INGRESS_HEADERS.userIpKey) || "unknown";
    const userCountry =
        req.headers.get(INGRESS_HEADERS.userIpCountryKey) || "unknown";

    if (isPrivateRoute) {
        checkIfUserIsLoggedIn(req);
    }

    req.headers.set("x-pathname", pathname);
    req.headers.set("real-ip", userIpAddress);
    req.headers.set("real-country", userCountry);
    req.headers.set("real-user-agent", userAgent || "unknown");
    const response = handleI18NRouting(req);
    if (userCountry && userCountry !== "unknown") {
        response.cookies.set("user_country", userCountry, { path: "/", maxAge: 86400 });
    }
    const inviteParam = req.nextUrl.searchParams.get("invite");
    if (inviteParam) {
        response.cookies.set("invite_code", inviteParam, { path: "/", maxAge: 30 * 24 * 60 * 60 });
    }
    return response;
}

const checkIfUserIsLoggedIn = (req: NextRequest) => {
    const isStaging = API_CONFIG.isStaging;
    const cookieName = isStaging ? "staging_accessToken" : "accessToken";
    const accessToken = req.cookies.get(cookieName)?.value;

    if (!accessToken) {
        req.nextUrl.pathname = "/";
        return;
    }

    try {
        const decodedJwt = decodeJwt(accessToken);

        if (!decodedJwt || !decodedJwt.exp) {
            req.nextUrl.pathname = "/";
            return;
        }

        const isJwtExpired = decodedJwt.exp * 1000 < Date.now();

        if (isJwtExpired) {
            req.nextUrl.pathname = "/";
        }
    } catch {
        req.nextUrl.pathname = "/";
    }
};

export const config = {
    matcher: "/((?!api|trpc|logout|peka|jemka|_next/static|_next/image|favicon.ico|manifest.webmanifest|_vercel|.*\\..*).*)",
};
