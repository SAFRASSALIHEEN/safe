
import { NextResponse, NextRequest } from 'next/server'
// This function can be marked `async` if using `await` inside

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isPublicPath = path === '/login';
  const isTwoFactorPath = path.startsWith('/login/') && path !== '/login'; // Matches /login/something, but not /login

  const token = request.cookies.get('authToken')?.value || '';

  // If user is trying to access login or signup and is already logged in
  if (isPublicPath && token) {

    return NextResponse.redirect(new URL('/', request.nextUrl));
  }

  if (isTwoFactorPath && !token) {
    // We'll allow access here, but the two-factor page itself needs to validate the encrypted email.
    return NextResponse.next();
  }

  // If user is not on a public path or the two-factor path and doesn't have a token, redirect to login
  if (!isPublicPath && !isTwoFactorPath && !token) {
    return NextResponse.redirect(new URL('/login', request.nextUrl));
  }

  // If the user has a token, allow access to any route (assuming all other routes are protected)
  if (token) {
    return NextResponse.next();
  }

  return NextResponse.next();
}


export const config = {
  matcher: [
    '/login/:path*',
    '/',

  ],

}