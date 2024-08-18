import { NextRequest, NextResponse } from 'next/server';
import * as jose from 'jose';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export async function middleware(request: NextRequest) {
    const token = request.cookies.get('token')?.value;

    // Bug fix: infinite loop in redirection
    const { pathname } = request.nextUrl;
    const isExcludedRoute =
        pathname.startsWith('/login') || pathname.startsWith('/register');

    // Allowing access to login and register routes
    if (isExcludedRoute) {
        console.log(`Proceed to ${pathname} page`);
        return NextResponse.next();
    } else {
        console.log(`Route ${pathname} is auth guarded`);
    }

    if (!token) {
        console.log('No token found, redirecting to login page.');
        return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
        const { payload, protectedHeader } = await jose.jwtVerify(
            token,
            new TextEncoder().encode(JWT_SECRET as string),
        );

        console.log(payload, protectedHeader);

        console.log('Token is valid, proceeding to next middleware or route.');
        return NextResponse.next();
    } catch (error) {
        if (error instanceof jose.errors.JWTExpired) {
            console.error('Token has expired, redirecting to home page.');
        } else if (error instanceof jose.errors.JWTInvalid) {
            console.error('Invalid token, redirecting to login page.', error);
        } else {
            console.error(
                'Error verifying token, redirecting to login page.',
                error,
            );
        }
        return NextResponse.redirect(new URL('/login', request.url));
    }
}

/**
 * Update - Ash - code review - Middleware should not run on:
 */
export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|login|register|images).*)',
    ],
};
