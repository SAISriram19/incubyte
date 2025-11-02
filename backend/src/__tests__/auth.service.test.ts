import { AuthService } from '../services/auth.service';
import { pool } from '../config/database';
import bcrypt from 'bcrypt';

jest.mock('../config/database');

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('should create a new user with hashed password', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        password: 'hashedPassword',
        is_admin: false,
        created_at: new Date(),
      };

      const mockQuery = jest.fn().mockResolvedValue({ rows: [mockUser] });
      (pool.query as jest.Mock) = mockQuery;

      const result = await authService.register('test@example.com', 'password123');

      expect(mockQuery).toHaveBeenCalled();
      expect(result).toHaveProperty('id');
      expect(result.email).toBe('test@example.com');
    });

    it('should throw error if email already exists', async () => {
      const mockQuery = jest.fn().mockRejectedValue({ code: '23505' });
      (pool.query as jest.Mock) = mockQuery;

      await expect(
        authService.register('existing@example.com', 'password123')
      ).rejects.toThrow('Email already exists');
    });
  });

  describe('login', () => {
    it('should return user and token for valid credentials', async () => {
      const hashedPassword = await bcrypt.hash('password123', 10);
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        password: hashedPassword,
        is_admin: false,
        created_at: new Date(),
      };

      const mockQuery = jest.fn().mockResolvedValue({ rows: [mockUser] });
      (pool.query as jest.Mock) = mockQuery;

      const result = await authService.login('test@example.com', 'password123');

      expect(result).toHaveProperty('user');
      expect(result).toHaveProperty('token');
      expect(result.user.email).toBe('test@example.com');
    });

    it('should throw error for invalid credentials', async () => {
      const mockQuery = jest.fn().mockResolvedValue({ rows: [] });
      (pool.query as jest.Mock) = mockQuery;

      await expect(
        authService.login('test@example.com', 'wrongpassword')
      ).rejects.toThrow('Invalid credentials');
    });
  });
});
