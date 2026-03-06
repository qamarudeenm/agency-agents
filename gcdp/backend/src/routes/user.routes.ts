import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { query } from '../config/database';

const router = Router();

// Get current user profile
router.get('/me', authenticate, async (req: any, res, next) => {
  try {
    const result = await query(
      `SELECT id, email, full_name, role, institution, is_verified, created_at 
       FROM users WHERE id = $1`,
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Update profile
router.put('/me', authenticate, async (req: any, res, next) => {
  try {
    const { full_name, institution } = req.body;

    const result = await query(
      `UPDATE users SET full_name = COALESCE($1, full_name), institution = COALESCE($2, institution)
       WHERE id = $3 RETURNING id, email, full_name, role, institution`,
      [full_name, institution, req.user.id]
    );

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

export default router;
