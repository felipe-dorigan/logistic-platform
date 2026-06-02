import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { PUBLIC_ROUTES, ROUTES } from '@/lib/constants/routes';

export function middleware(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(route + '/')
  );

  const accessToken  = request.cookies.get('lp_access_token')?.value;
  const refreshToken = request.cookies.get('lp_refresh_token')?.value;
  const hasSession   = Boolean(accessToken && refreshToken);

  // Usuário autenticado tentando acessar rota pública → redirecionar ao dashboard
  if (isPublicRoute && hasSession) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, request.url));
  }

  // Usuário não autenticado tentando acessar rota privada → redirecionar ao login
  if (!isPublicRoute && !hasSession) {
    const loginUrl = new URL(ROUTES.AUTH.LOGIN, request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  // Aplica o middleware em todas as rotas exceto assets, API e _next
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|icons|images).*)'],
};
