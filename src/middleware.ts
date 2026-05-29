import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;

	// Allow Next internals, API routes, and public/static files through
	if (
		pathname.startsWith("/_next") ||
		pathname.startsWith("/api") ||
		pathname === "/favicon.ico" ||
		PUBLIC_FILE.test(pathname)
	) {
		return NextResponse.next();
	}

	// Always show the home page for any route
	if (pathname !== "/") {
		const url = request.nextUrl.clone();
		url.pathname = "/";
		url.search = "";
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/:path*"],
};

