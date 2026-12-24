import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, isLocale, isLocalizedPath } from '@/lib/i18n';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstPart = pathname.split('/')[1];

  if (isLocale(firstPart)) {
    if (firstPart === defaultLocale) {
      const url = request.nextUrl.clone();
      url.pathname = pathname.slice(firstPart.length + 1) || '/';
      return NextResponse.redirect(url, 308);
    }

    return NextResponse.next();
  }

  if (isLocalizedPath(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
