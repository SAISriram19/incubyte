import { SweetService } from '../services/sweet.service';
import { pool } from '../config/database';

jest.mock('../config/database');

describe('SweetService', () => {
  let sweetService: SweetService;

  beforeEach(() => {
    sweetService = new SweetService();
    jest.clearAllMocks();
  });

  describe('createSweet', () => {
    it('should create a new sweet', async () => {
      const mockSweet = {
        id: 1,
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 2.50,
        quantity: 100,
        created_at: new Date(),
        updated_at: new Date(),
      };

      const mockQuery = jest.fn().mockResolvedValue({ rows: [mockSweet] });
      (pool.query as jest.Mock) = mockQuery;

      const result = await sweetService.createSweet({
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 2.50,
        quantity: 100,
      });

      expect(mockQuery).toHaveBeenCalled();
      expect(result.name).toBe('Chocolate Bar');
    });
  });

  describe('getAllSweets', () => {
    it('should return all sweets', async () => {
      const mockSweets = [
        { id: 1, name: 'Chocolate', category: 'Chocolate', price: 2.50, quantity: 100 },
        { id: 2, name: 'Gummy Bears', category: 'Gummy', price: 1.50, quantity: 50 },
      ];

      const mockQuery = jest.fn().mockResolvedValue({ rows: mockSweets });
      (pool.query as jest.Mock) = mockQuery;

      const result = await sweetService.getAllSweets();

      expect(result.length).toBe(2);
    });
  });

  describe('searchSweets', () => {
    it('should search sweets by name', async () => {
      const mockSweets = [
        { id: 1, name: 'Chocolate Bar', category: 'Chocolate', price: 2.50, quantity: 100 },
      ];

      const mockQuery = jest.fn().mockResolvedValue({ rows: mockSweets });
      (pool.query as jest.Mock) = mockQuery;

      const result = await sweetService.searchSweets({ name: 'Chocolate' });

      expect(result.length).toBe(1);
      expect(result[0].name).toContain('Chocolate');
    });
  });

  describe('updateSweet', () => {
    it('should update a sweet', async () => {
      const mockSweet = {
        id: 1,
        name: 'Updated Chocolate',
        category: 'Chocolate',
        price: 3.00,
        quantity: 100,
        updated_at: new Date(),
      };

      const mockQuery = jest.fn().mockResolvedValue({ rows: [mockSweet] });
      (pool.query as jest.Mock) = mockQuery;

      const result = await sweetService.updateSweet(1, { price: 3.00 });

      expect(result?.price).toBe(3.00);
    });
  });

  describe('deleteSweet', () => {
    it('should delete a sweet', async () => {
      const mockQuery = jest.fn().mockResolvedValue({ rowCount: 1 });
      (pool.query as jest.Mock) = mockQuery;

      const result = await sweetService.deleteSweet(1);

      expect(result).toBe(true);
    });
  });

  describe('purchaseSweet', () => {
    it('should decrease quantity when purchasing', async () => {
      const mockSweet = { id: 1, quantity: 10 };
      const mockUpdatedSweet = { id: 1, quantity: 9 };

      const mockQuery = jest.fn()
        .mockResolvedValueOnce({ rows: [mockSweet] })
        .mockResolvedValueOnce({ rows: [mockUpdatedSweet] });
      (pool.query as jest.Mock) = mockQuery;

      const result = await sweetService.purchaseSweet(1, 1);

      expect(result?.quantity).toBe(9);
    });

    it('should throw error if quantity is insufficient', async () => {
      const mockSweet = { id: 1, quantity: 0 };
      const mockQuery = jest.fn().mockResolvedValue({ rows: [mockSweet] });
      (pool.query as jest.Mock) = mockQuery;

      await expect(sweetService.purchaseSweet(1, 1)).rejects.toThrow('Insufficient quantity');
    });
  });

  describe('restockSweet', () => {
    it('should increase quantity when restocking', async () => {
      const mockSweet = { id: 1, quantity: 10 };
      const mockUpdatedSweet = { id: 1, quantity: 20 };

      const mockQuery = jest.fn()
        .mockResolvedValueOnce({ rows: [mockSweet] })
        .mockResolvedValueOnce({ rows: [mockUpdatedSweet] });
      (pool.query as jest.Mock) = mockQuery;

      const result = await sweetService.restockSweet(1, 10);

      expect(result?.quantity).toBe(20);
    });
  });
});
