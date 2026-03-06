import { Router } from 'express';
import { query } from '../config/database';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

const router = Router();

// Dashboard stats
router.get('/stats', authenticate, authorize('superadmin'), async (req: AuthRequest, res, next) => {
  try {
    const [users, curricula, comments, activity] = await Promise.all([
      query('SELECT COUNT(*) as total, role FROM users GROUP BY role'),
      query('SELECT COUNT(*) as total, is_published FROM curricula GROUP BY is_published'),
      query('SELECT COUNT(*) as total, is_approved FROM comments GROUP BY is_approved'),
      query('SELECT COUNT(*) as total FROM activity_logs WHERE created_at > NOW() - INTERVAL \'7 days\'')
    ]);

    res.json({
      success: true,
      data: {
        users: users.rows,
        curricula: curricula.rows,
        comments: comments.rows,
        recentActivity: activity.rows[0]?.total || 0
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get all users
router.get('/users', authenticate, authorize('superadmin'), async (req: AuthRequest, res, next) => {
  try {
    const result = await query(
      `SELECT id, email, full_name, role, institution, is_verified, is_active, created_at 
       FROM users ORDER BY created_at DESC LIMIT 100`
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
});

// Update user role
router.put('/users/:id/role', authenticate, authorize('superadmin'), async (req: AuthRequest, res, next) => {
  try {
    const { role } = req.body;
    
    if (!['general_user', 'researcher', 'superadmin'].includes(role)) {
      throw new AppError('Invalid role', 400);
    }

    const result = await query(
      `UPDATE users SET role = $1 WHERE id = $2 RETURNING id, email, full_name, role, institution`,
      [role, req.params.id]
    );

    if (result.rows.length === 0) {
      throw new AppError('User not found', 404);
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Get pending comments
router.get('/comments/pending', authenticate, authorize('superadmin'), async (req: AuthRequest, res, next) => {
  try {
    const result = await query(
      `SELECT c.*, u.full_name as user_name, u.email as user_email, 
              curr.title as curriculum_title
       FROM comments c
       LEFT JOIN users u ON c.user_id = u.id
       LEFT JOIN curricula curr ON c.curriculum_id = curr.id
       WHERE c.is_approved = false AND c.is_deleted = false
       ORDER BY c.created_at DESC`
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
});

// Get activity logs
router.get('/activity-logs', authenticate, authorize('superadmin'), async (req: AuthRequest, res, next) => {
  try {
    const { limit = 50 } = req.query;
    
    const result = await query(
      `SELECT al.*, u.email as user_email, u.full_name as user_name
       FROM activity_logs al
       LEFT JOIN users u ON al.user_id = u.id
       ORDER BY al.created_at DESC
       LIMIT $1`,
      [parseInt(limit as string)]
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
});

export default router;
