import { NextRequest, NextResponse } from 'next/server';

const PROTECTED_ROUTES = ['/'];

export function proxy(request: NextRequest) {
  if (process.env.LOCAL_MOCK_MODE === 'true' && process.env.NODE_ENV === 'development') {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  const isProtectedRoute = PROTECTED_ROUTES.some((route) => pathname === route);

  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get('token')?.value;

  if (!token) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
