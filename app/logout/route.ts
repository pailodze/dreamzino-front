import {NextRequest, NextResponse} from "next/server";
import {API_CONFIG} from "@/config/config";

export async function GET(request: NextRequest) {
    const response = NextResponse.redirect(new URL('/', request.url))
    const cookieName = API_CONFIG.isStaging ? 'staging_accessToken' : 'accessToken'
    const refreshTokenCookieName = API_CONFIG.isStaging ? 'staging_refreshToken' : 'refreshToken'
    response.cookies.set(cookieName, '', {maxAge: 0, path: '/'})
    response.cookies.set(refreshTokenCookieName, '', {maxAge: 0, path: '/'})

    return response
}
