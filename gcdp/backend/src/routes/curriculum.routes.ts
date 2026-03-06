import { Router, Request } from 'express';
import { body, validationResult } from 'express-validator';
import { query } from '../config/database';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

const router = Router();

// Get all curricula (with filters)
router.get('/', async (req: any, res, next) => {
  try {
    const { category, level, search, published } = req.query;
    
    let queryText = `
      SELECT c.*, cat.name as category_name, cat.slug as category_slug,
             u.full_name as creator_name, u.institution as creator_institution
      FROM curricula c
      LEFT JOIN curriculum_categories cat ON c.category_id = cat.id
      LEFT JOIN users u ON c.created_by = u.id
      WHERE 1=1
    `;
    
    const params: any[] = [];
    let paramIndex = 1;

    if (category) {
      queryText += ` AND c.category_id = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    if (level) {
      queryText += ` AND c.level = $${paramIndex}`;
      params.push(level);
      paramIndex++;
    }

    if (search) {
      queryText += ` AND (c.title ILIKE $${paramIndex} OR c.description ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    // Only show published curricula to general users
    if (!req.user || req.user.role !== 'superadmin') {
      queryText += ` AND c.is_published = true`;
    } else if (published !== undefined) {
      queryText += ` AND c.is_published = $${paramIndex}`;
      params.push(published === 'true');
      paramIndex++;
    }

    queryText += ' ORDER BY c.created_at DESC LIMIT 50';

    const result = await query(queryText, params);

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
});

// Get single curriculum by slug
router.get('/:slug', async (req, res, next) => {
  try {
    const result = await query(
      `SELECT c.*, cat.name as category_name, cat.slug as category_slug,
              u.full_name as creator_name, u.institution as creator_institution
       FROM curricula c
       LEFT JOIN curriculum_categories cat ON c.category_id = cat.id
       LEFT JOIN users u ON c.created_by = u.id
       WHERE c.slug = $1`,
      [req.params.slug]
    );

    if (result.rows.length === 0) {
      throw new AppError('Curriculum not found', 404);
    }

    const curriculum = result.rows[0];

    // Increment view count
    await query('UPDATE curricula SET view_count = view_count + 1 WHERE id = $1', [curriculum.id]);

    res.json({ success: true, data: curriculum });
  } catch (error) {
    next(error);
  }
});

// Create curriculum (superadmin/researcher only)
router.post('/', authenticate, authorize('superadmin', 'researcher'), [
  body('title').trim().notEmpty(),
  body('category_id').isUUID(),
  body('content').isObject(),
  body('level').optional().trim(),
  body('description').optional().trim()
], async (req: AuthRequest, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(`Validation error: ${errors.array()[0].msg}`, 400);
    }

    const { title, category_id, level, description, content } = req.body;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const result = await query(
      `INSERT INTO curricula (title, slug, category_id, level, description, content, created_by, is_published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, false)
       RETURNING *`,
      [title, slug, category_id, level || null, description || null, content, req.user!.id]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Update curriculum
router.put('/:id', authenticate, authorize('superadmin', 'researcher'), async (req: AuthRequest, res, next) => {
  try {
    const { title, level, description, content, is_published } = req.body;

    const result = await query(
      `UPDATE curricula 
       SET title = COALESCE($1, title),
           level = COALESCE($2, level),
           description = COALESCE($3, description),
           content = COALESCE($4, content),
           is_published = COALESCE($5, is_published),
           version = version + 1
       WHERE id = $6 RETURNING *`,
      [title, level, description, content, is_published, req.params.id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Curriculum not found', 404);
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

export default router;
