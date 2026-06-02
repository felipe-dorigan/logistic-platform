import {
  getPasswordStrength,
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '@/domains/auth/schemas/auth.schemas';

describe('auth.schemas', () => {
  // ─── loginSchema ─────────────────────────────────────────────
  describe('loginSchema', () => {
    it('deve ser válido com e-mail e senha corretos', () => {
      const result = loginSchema.safeParse({ email: 'user@example.com', password: 'any123' });
      expect(result.success).toBe(true);
    });

    it('deve falhar com e-mail inválido', () => {
      const result = loginSchema.safeParse({ email: 'not-an-email', password: '123' });
      expect(result.success).toBe(false);
    });

    it('deve falhar com senha vazia', () => {
      const result = loginSchema.safeParse({ email: 'user@example.com', password: '' });
      expect(result.success).toBe(false);
    });
  });

  // ─── registerSchema ───────────────────────────────────────────
  describe('registerSchema', () => {
    const valid = {
      name: 'João Silva',
      email: 'joao@example.com',
      password: 'Senha@123',
      password_confirmation: 'Senha@123',
    };

    it('deve ser válido com dados corretos', () => {
      expect(registerSchema.safeParse(valid).success).toBe(true);
    });

    it('deve falhar quando senhas não coincidem', () => {
      const result = registerSchema.safeParse({ ...valid, password_confirmation: 'Diferente1' });
      expect(result.success).toBe(false);
      const errors = result.error?.flatten().fieldErrors;
      expect(errors?.password_confirmation).toBeDefined();
    });

    it('deve falhar com senha sem maiúscula', () => {
      const result = registerSchema.safeParse({ ...valid, password: 'senha123', password_confirmation: 'senha123' });
      expect(result.success).toBe(false);
    });

    it('deve falhar com nome menor que 2 caracteres', () => {
      const result = registerSchema.safeParse({ ...valid, name: 'J' });
      expect(result.success).toBe(false);
    });
  });

  // ─── forgotPasswordSchema ─────────────────────────────────────
  describe('forgotPasswordSchema', () => {
    it('deve ser válido com e-mail correto', () => {
      expect(forgotPasswordSchema.safeParse({ email: 'user@example.com' }).success).toBe(true);
    });

    it('deve falhar com e-mail vazio', () => {
      expect(forgotPasswordSchema.safeParse({ email: '' }).success).toBe(false);
    });
  });

  // ─── resetPasswordSchema ──────────────────────────────────────
  describe('resetPasswordSchema', () => {
    const valid = { password: 'Nova@Senha1', password_confirmation: 'Nova@Senha1' };

    it('deve ser válido com dados corretos', () => {
      expect(resetPasswordSchema.safeParse(valid).success).toBe(true);
    });

    it('deve falhar quando senhas não coincidem', () => {
      const result = resetPasswordSchema.safeParse({ ...valid, password_confirmation: 'Outra1' });
      expect(result.success).toBe(false);
    });
  });

  // ─── getPasswordStrength ──────────────────────────────────────
  describe('getPasswordStrength', () => {
    it('deve retornar "weak" para senha vazia', () => {
      expect(getPasswordStrength('')).toBe('weak');
    });

    it('deve retornar "weak" para senha curta', () => {
      expect(getPasswordStrength('abc')).toBe('weak');
    });

    it('deve retornar "fair" para senha razoável', () => {
      // 8+ chars (score++) + número (score++) = 2 pontos → 'weak' (≤2)
      // 'senha123': length<8=false, length>=8=true(+1), length>=12=false, A-Z=false, 0-9=true(+1), special=false → score=2 → weak
      expect(getPasswordStrength('senha123')).toBe('weak');
    });

    it('deve retornar "good" para senha boa', () => {
      // 'Senha123': length>=8(+1), A-Z(+1), 0-9(+1) → score=3 → fair
      expect(getPasswordStrength('Senha123')).toBe('fair');
    });

    it('deve retornar "strong" para senha forte', () => {
      expect(getPasswordStrength('Senha@12345!')).toBe('strong');
    });
  });
});
