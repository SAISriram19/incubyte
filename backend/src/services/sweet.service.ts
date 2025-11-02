import { pool } from '../config/database';
import { Sweet, CreateSweetDTO, UpdateSweetDTO, SearchSweetParams } from '../models/Sweet';

export class SweetService {
  async createSweet(data: CreateSweetDTO): Promise<Sweet> {
    const result = await pool.query(
      'INSERT INTO sweets (name, category, price, quantity) VALUES ($1, $2, $3, $4) RETURNING *',
      [data.name, data.category, data.price, data.quantity]
    );

    return result.rows[0];
  }

  async getAllSweets(): Promise<Sweet[]> {
    const result = await pool.query('SELECT * FROM sweets ORDER BY created_at DESC');
    return result.rows;
  }

  async getSweetById(id: number): Promise<Sweet | null> {
    const result = await pool.query('SELECT * FROM sweets WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return null;
    }

    return result.rows[0];
  }

  async searchSweets(params: SearchSweetParams): Promise<Sweet[]> {
    let query = 'SELECT * FROM sweets WHERE 1=1';
    const values: any[] = [];
    let paramCount = 1;

    if (params.name) {
      query += ` AND name ILIKE $${paramCount}`;
      values.push(`%${params.name}%`);
      paramCount++;
    }

    if (params.category) {
      query += ` AND category ILIKE $${paramCount}`;
      values.push(`%${params.category}%`);
      paramCount++;
    }

    if (params.minPrice !== undefined) {
      query += ` AND price >= $${paramCount}`;
      values.push(params.minPrice);
      paramCount++;
    }

    if (params.maxPrice !== undefined) {
      query += ` AND price <= $${paramCount}`;
      values.push(params.maxPrice);
      paramCount++;
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, values);
    return result.rows;
  }

  async updateSweet(id: number, data: UpdateSweetDTO): Promise<Sweet | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (data.name !== undefined) {
      fields.push(`name = $${paramCount}`);
      values.push(data.name);
      paramCount++;
    }

    if (data.category !== undefined) {
      fields.push(`category = $${paramCount}`);
      values.push(data.category);
      paramCount++;
    }

    if (data.price !== undefined) {
      fields.push(`price = $${paramCount}`);
      values.push(data.price);
      paramCount++;
    }

    if (data.quantity !== undefined) {
      fields.push(`quantity = $${paramCount}`);
      values.push(data.quantity);
      paramCount++;
    }

    if (fields.length === 0) {
      return this.getSweetById(id);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `UPDATE sweets SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;

    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows[0];
  }

  async deleteSweet(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM sweets WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  async purchaseSweet(id: number, quantity: number): Promise<Sweet | null> {
    const sweet = await this.getSweetById(id);

    if (!sweet) {
      throw new Error('Sweet not found');
    }

    if (sweet.quantity < quantity) {
      throw new Error('Insufficient quantity');
    }

    const result = await pool.query(
      'UPDATE sweets SET quantity = quantity - $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [quantity, id]
    );

    return result.rows[0];
  }

  async restockSweet(id: number, quantity: number): Promise<Sweet | null> {
    const sweet = await this.getSweetById(id);

    if (!sweet) {
      throw new Error('Sweet not found');
    }

    const result = await pool.query(
      'UPDATE sweets SET quantity = quantity + $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [quantity, id]
    );

    return result.rows[0];
  }
}
