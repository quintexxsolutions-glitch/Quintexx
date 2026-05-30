import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const decodedPath = decodeURIComponent(pathname).trim();
  
  // Redirect if pathname has space, underscore, or is concatenated
  if (
    decodedPath === '/get started' ||
    decodedPath === '/get_started' ||
    decodedPath === '/getstarted'
  ) {
    const url = request.nextUrl.clone();
    url.pathname = '/get-started';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Matches all page requests except static folders, files, and API endpoints
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
