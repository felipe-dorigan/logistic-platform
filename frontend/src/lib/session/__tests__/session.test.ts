import { sessionManager } from '@/lib/session/session';

// Mock do js-cookie para ambiente Node.js (sem document.cookie)
const cookieStore: Record<string, string> = {};
jest.mock('js-cookie', () => ({
  set: (key: string, value: string) => { cookieStore[key] = value; },
  get: (key: string) => cookieStore[key],
  remove: (key: string) => { delete cookieStore[key]; },
}));

const mockUser = {
  id: 'uuid-1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'STANDARD' as const,
  created_at: new Date().toISOString(),
};

const mockTokens = {
  access_token: 'access-abc',
  refresh_token: 'refresh-xyz',
  expires_in: 3600,
};

describe('sessionManager', () => {
  beforeEach(() => {
    Object.keys(cookieStore).forEach((k) => delete cookieStore[k]);
  });

  it('deve salvar e recuperar sessão corretamente', () => {
    sessionManager.save(mockUser, mockTokens);
    const session = sessionManager.get();
    expect(session.access_token).toBe('access-abc');
    expect(session.refresh_token).toBe('refresh-xyz');
    expect(session.user?.email).toBe('test@example.com');
  });

  it('deve indicar sessão válida após save', () => {
    sessionManager.save(mockUser, mockTokens);
    expect(sessionManager.hasValidSession()).toBe(true);
  });

  it('deve indicar sessão inválida após clear', () => {
    sessionManager.save(mockUser, mockTokens);
    sessionManager.clear();
    expect(sessionManager.hasValidSession()).toBe(false);
  });

  it('deve indicar token não expirado logo após save', () => {
    sessionManager.save(mockUser, mockTokens);
    expect(sessionManager.isAccessTokenExpired()).toBe(false);
  });

  it('deve atualizar tokens corretamente', () => {
    sessionManager.save(mockUser, mockTokens);
    sessionManager.updateTokens({ ...mockTokens, access_token: 'new-access' });
    const session = sessionManager.get();
    expect(session.access_token).toBe('new-access');
  });

  it('deve retornar sessão vazia quando não há cookies', () => {
    const session = sessionManager.get();
    expect(session.user).toBeNull();
    expect(session.access_token).toBeNull();
  });
});
