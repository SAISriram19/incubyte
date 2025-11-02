import { Response } from 'express';
import { SweetService } from '../services/sweet.service';
import { AuthRequest } from '../middleware/auth.middleware';

const sweetService = new SweetService();

export class SweetController {
  async createSweet(req: AuthRequest, res: Response) {
    try {
      const { name, category, price, quantity } = req.body;

      if (!name || !category || price === undefined || quantity === undefined) {
        return res.status(400).json({ error: 'All fields are required' });
      }

      const sweet = await sweetService.createSweet({ name, category, price, quantity });

      res.status(201).json(sweet);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getAllSweets(req: AuthRequest, res: Response) {
    try {
      const sweets = await sweetService.getAllSweets();
      res.status(200).json(sweets);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async searchSweets(req: AuthRequest, res: Response) {
    try {
      const { name, category, minPrice, maxPrice } = req.query;

      const searchParams = {
        name: name as string,
        category: category as string,
        minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
      };

      const sweets = await sweetService.searchSweets(searchParams);
      res.status(200).json(sweets);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async updateSweet(req: AuthRequest, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const { name, category, price, quantity } = req.body;

      const sweet = await sweetService.updateSweet(id, { name, category, price, quantity });

      if (!sweet) {
        return res.status(404).json({ error: 'Sweet not found' });
      }

      res.status(200).json(sweet);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async deleteSweet(req: AuthRequest, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const deleted = await sweetService.deleteSweet(id);

      if (!deleted) {
        return res.status(404).json({ error: 'Sweet not found' });
      }

      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async purchaseSweet(req: AuthRequest, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const { quantity } = req.body;

      if (!quantity || quantity <= 0) {
        return res.status(400).json({ error: 'Valid quantity is required' });
      }

      const sweet = await sweetService.purchaseSweet(id, quantity);

      res.status(200).json(sweet);
    } catch (error: any) {
      if (error.message === 'Sweet not found') {
        return res.status(404).json({ error: error.message });
      }
      if (error.message === 'Insufficient quantity') {
        return res.status(400).json({ error: error.message });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async restockSweet(req: AuthRequest, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const { quantity } = req.body;

      if (!quantity || quantity <= 0) {
        return res.status(400).json({ error: 'Valid quantity is required' });
      }

      const sweet = await sweetService.restockSweet(id, quantity);

      res.status(200).json(sweet);
    } catch (error: any) {
      if (error.message === 'Sweet not found') {
        return res.status(404).json({ error: error.message });
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
