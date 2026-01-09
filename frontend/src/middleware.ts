import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that require authentication
const protectedRoutes = [
    '/dashboard',
    '/transactions',
    '/budget',
    '/cards',
    '/settings',
];

// Routes that should redirect to dashboard if logged in
const authRoutes = ['/login', '/register'];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check for access token in cookies or localStorage (via cookie)
    const accessToken = request.cookies.get('access_token')?.value;

    // For client-side token storage, we'll check a session indicator cookie
    const hasSession = request.cookies.get('has_session')?.value === 'true';

    const isAuthenticated = accessToken || hasSession;

    // Check if trying to access protected route without auth
    const isProtectedRoute = protectedRoutes.some(route =>
        pathname.startsWith(route)
    );

    if (isProtectedRoute && !isAuthenticated) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Check if trying to access auth routes while logged in
    const isAuthRoute = authRoutes.some(route => pathname === route);

    if (isAuthRoute && isAuthenticated) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/transactions/:path*',
        '/budget/:path*',
        '/cards/:path*',
        '/settings/:path*',
        '/login',
        '/register',
    ],
};
