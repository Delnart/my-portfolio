import { NextRequest, NextResponse } from 'next/server';
import { locales } from './lib/i18n';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return NextResponse.next();

  const cookie = req.cookies.get('locale')?.value ?? '';
  const header = (req.headers.get('accept-language') ?? '').toLowerCase();
  const locale = locales.includes(cookie as (typeof locales)[number])
    ? cookie
    : header.includes('uk')
      ? 'uk'
      : 'en';

  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!admin|api|uploads|_next|favicon\\.ico|.*\\..*).*)'],
};
