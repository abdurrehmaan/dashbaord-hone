import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Redirect root path to /score
  if (request.nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/score', request.url));
  }
}

export const config = {
  matcher: '/',
};
