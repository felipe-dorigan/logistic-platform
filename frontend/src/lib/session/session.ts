import Cookies from 'js-cookie';
import type { AuthTokens, AuthUser, SessionState } from '@/domains/auth/types/auth.types';

const COOKIE_ACCESS_TOKEN  = 'lp_access_token';
const COOKIE_REFRESH_TOKEN = 'lp_refresh_token';
const COOKIE_USER          = 'lp_user';
const COOKIE_EXPIRES_AT    = 'lp_expires_at';

// Secure flag apenas em produção para facilitar dev local
const IS_PROD = process.env.NODE_ENV === 'production';

export const sessionManager = {
  save(user: AuthUser, tokens: AuthTokens): void {
    const expiresAt = Date.now() + tokens.expires_in * 1000;
    // access_token: sessão (sem expires explícito → até fechar browser)
    Cookies.set(COOKIE_ACCESS_TOKEN, tokens.access_token, {
      secure: IS_PROD,
      sameSite: 'strict',
    });
    // refresh_token: 7 dias
    Cookies.set(COOKIE_REFRESH_TOKEN, tokens.refresh_token, {
      expires: 7,
      secure: IS_PROD,
      sameSite: 'strict',
    });
    Cookies.set(COOKIE_EXPIRES_AT, String(expiresAt), {
      expires: 7,
      secure: IS_PROD,
      sameSite: 'strict',
    });
    Cookies.set(COOKIE_USER, JSON.stringify(user), {
      expires: 7,
      secure: IS_PROD,
      sameSite: 'strict',
    });
  },

  get(): SessionState {
    const access_token  = Cookies.get(COOKIE_ACCESS_TOKEN) ?? null;
    const refresh_token = Cookies.get(COOKIE_REFRESH_TOKEN) ?? null;
    const expires_at    = Cookies.get(COOKIE_EXPIRES_AT) ? Number(Cookies.get(COOKIE_EXPIRES_AT)) : null;

    let user: AuthUser | null = null;
    try {
      const raw = Cookies.get(COOKIE_USER);
      if (raw) user = JSON.parse(raw) as AuthUser;
    } catch {
      user = null;
    }

    return { user, access_token, refresh_token, expires_at };
  },

  isAccessTokenExpired(): boolean {
    const { expires_at } = sessionManager.get();
    if (!expires_at) return true;
    // Considera expirado com 30s de margem
    return Date.now() > expires_at - 30_000;
  },

  hasValidSession(): boolean {
    const { access_token, refresh_token } = sessionManager.get();
    return Boolean(access_token && refresh_token);
  },

  updateTokens(tokens: AuthTokens): void {
    const expiresAt = Date.now() + tokens.expires_in * 1000;
    Cookies.set(COOKIE_ACCESS_TOKEN, tokens.access_token, { secure: IS_PROD, sameSite: 'strict' });
    Cookies.set(COOKIE_REFRESH_TOKEN, tokens.refresh_token, { expires: 7, secure: IS_PROD, sameSite: 'strict' });
    Cookies.set(COOKIE_EXPIRES_AT, String(expiresAt), { expires: 7, secure: IS_PROD, sameSite: 'strict' });
  },

  clear(): void {
    Cookies.remove(COOKIE_ACCESS_TOKEN);
    Cookies.remove(COOKIE_REFRESH_TOKEN);
    Cookies.remove(COOKIE_EXPIRES_AT);
    Cookies.remove(COOKIE_USER);
  },
};
