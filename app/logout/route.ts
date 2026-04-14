import {NextRequest, NextResponse} from "next/server";
import {COOKIE_NAMES} from "@/config";
import {getCookieName} from "@/lib/get-cookie-name";

export async function GET(request: NextRequest) {
    const response = NextResponse.redirect(new URL('/', request.url))
    response.cookies.set(getCookieName(COOKIE_NAMES.AccessToken), '', {maxAge: 0, path: '/'})
    response.cookies.set(getCookieName(COOKIE_NAMES.RefreshToken), '', {maxAge: 0, path: '/'})

    return response
}
