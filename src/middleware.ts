import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authKey } from "./constants/auth.constant";
import { decodeToken } from "./utils/jwt";

const AuthRoutes = ["/login", "/register"];

const roleBasedPrivateRoutes = {
    PATIENT: [/^\/patient/],
    DOCTOR: [/^\/doctor/],
};

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const token = request.cookies.get(authKey)?.value;
    const user = decodeToken(token);

    if (!user) {
        if (AuthRoutes.includes(pathname)) {
            return NextResponse.next();
        }
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // role based routes
    const routes = roleBasedPrivateRoutes[user.role];
    if (routes && routes.some((route) => pathname.match(route))) {
        return NextResponse.next();
    }

    return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
    matcher: ["/login", "/register", "/patient/:page*", "/doctor/:page*"],
};
