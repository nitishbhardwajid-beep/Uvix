import { NextResponse } from 'next/server';

export function middleware(request) {
  if (request.nextUrl.pathname === '/') {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.pathname = '/';
  destination.search = '';
  return NextResponse.redirect(destination, 307);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|uvix-logo.svg).*)'],
};