import {NextRequest, NextResponse} from "next/server";
import {userService} from "@/shared/services/user.service";
import {handleAuthResponse} from "@/shared/actions/auth.actions";

export async function GET(request: NextRequest) {
    const response = NextResponse.redirect(new URL('/', request.url))
    const queryParams = request.nextUrl.searchParams;

    const token = queryParams.get("token");
    if (!token) {
        return response;
    }

    const res = await userService.loginWithMagicLink(token);
    if (!res.ok) {
        return response;
    }

    const {tokens} = res.data;
    await handleAuthResponse(tokens.accessToken, tokens.refreshToken);

    return response;
}
