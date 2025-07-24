// frontend: middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
    const token = request.cookies.get('adminToken')?.value;
    const pathname = request.nextUrl.pathname;

    console.log('Middleware: Path =', pathname, 'adminToken =', token || 'not found');

    // Allow access to /login
    if (pathname === '/login') {
        return NextResponse.next();
    }

    // Protect admin routes
    const isAdminRoute = pathname.startsWith('/admin');
    if (isAdminRoute && !token) {
        console.log('Redirecting to /login: No adminToken found');
        return NextResponse.redirect(new URL('/login', request.url));
    }

    if (isAdminRoute && token) {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/vendor/verify`, {
                method: 'GET',
                headers: {
                    Cookie: `adminToken=${token}`,
                },
                credentials: 'include', // Ensure cookies are sent
            });

            console.log('Verify response status:', response.status);

            if (!response.ok) {
                console.log('Redirecting to /login: Invalid adminToken');
                return NextResponse.redirect(new URL('/login', request.url));
            }

            return NextResponse.next();
        } catch (error) {
            console.error('Middleware: Token verification failed:', error);
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/login'],
};