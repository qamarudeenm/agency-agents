import { Router } from 'express';
import { query } from '../config/database';
import { AppError } from '../middleware/errorHandler';

const router = Router();

// Get all categories (with optional parent filter)
router.get('/', async (req, res, next) => {
  try {
    const { parent } = req.query;
    
    let queryText = `
      SELECT c.*, COUNT(cc.id) as children_count 
      FROM curriculum_categories c
      LEFT JOIN curriculum_categories cc ON cc.parent_id = c.id
    `;
    
    const params: any[] = [];
    
    if (parent) {
      queryText += ' WHERE c.parent_id = $1';
      params.push(parent);
    }
    
    queryText += ' GROUP BY c.id ORDER BY c.name';

    const result = await query(queryText, params);

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
});

// Get single category by slug
router.get('/:slug', async (req, res, next) => {
  try {
    const result = await query(
      `SELECT * FROM curriculum_categories WHERE slug = $1`,
      [req.params.slug]
    );

    if (result.rows.length === 0) {
      throw new AppError('Category not found', 404);
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

export default router;
