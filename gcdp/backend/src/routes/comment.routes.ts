import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import { query } from '../config/database';
import { authenticate, authorize, AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

const router = Router();

// Get comments for a curriculum (approved only for general users)
router.get('/curriculum/:curriculumId', async (req: any, res, next) => {
  try {
    const { curriculumId } = req.params;
    const isAdmin = req.user && ['superadmin', 'researcher'].includes(req.user.role);

    let queryText = `
      SELECT c.*, u.full_name as user_name, u.institution,
             (SELECT COUNT(*) FROM comments WHERE parent_comment_id = c.id) as reply_count
      FROM comments c
      LEFT JOIN users u ON c.user_id = u.id
      WHERE c.curriculum_id = $1 AND c.parent_comment_id IS NULL
    `;

    const params: any[] = [curriculumId];

    // General users only see approved comments, admins see all
    if (!isAdmin) {
      queryText += ' AND c.is_approved = true';
    }

    queryText += ' ORDER BY c.created_at DESC';

    const result = await query(queryText, params);

    // Get replies for each comment
    const commentsWithReplies = await Promise.all(
      result.rows.map(async (comment) => {
        const repliesResult = await query(
          `SELECT c.*, u.full_name as user_name, u.institution
           FROM comments c
           LEFT JOIN users u ON c.user_id = u.id
           WHERE c.parent_comment_id = $1 ${!isAdmin ? 'AND c.is_approved = true' : ''}
           ORDER BY c.created_at ASC`,
          [comment.id]
        );
        return { ...comment, replies: repliesResult.rows };
      })
    );

    res.json({ success: true, data: commentsWithReplies });
  } catch (error) {
    next(error);
  }
});

// Add comment to curriculum
router.post('/curriculum/:curriculumId', authenticate, [
  body('content').trim().isLength({ min: 1, max: 2000 })
], async (req: AuthRequest, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(`Validation error: ${errors.array()[0].msg}`, 400);
    }

    const { content } = req.body;
    const { curriculumId } = req.params;

    // Verify curriculum exists
    const curriculumCheck = await query('SELECT id FROM curricula WHERE id = $1', [curriculumId]);
    if (curriculumCheck.rows.length === 0) {
      throw new AppError('Curriculum not found', 404);
    }

    const result = await query(
      `INSERT INTO comments (curriculum_id, user_id, content, is_approved)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [curriculumId, req.user!.id, content, req.user!.role === 'superadmin'] // Auto-approve superadmin
    );

    res.status(201).json({ 
      success: true, 
      data: result.rows[0],
      message: req.user!.role === 'superadmin' ? 'Comment posted' : 'Comment submitted for approval'
    });
  } catch (error) {
    next(error);
  }
});

// Reply to comment
router.post('/:commentId/reply', authenticate, [
  body('content').trim().isLength({ min: 1, max: 2000 })
], async (req: AuthRequest, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(`Validation error: ${errors.array()[0].msg}`, 400);
    }

    const { content } = req.body;
    const { commentId } = req.params;

    // Verify parent comment exists
    const parentCheck = await query('SELECT curriculum_id FROM comments WHERE id = $1', [commentId]);
    if (parentCheck.rows.length === 0) {
      throw new AppError('Parent comment not found', 404);
    }

    const result = await query(
      `INSERT INTO comments (curriculum_id, parent_comment_id, user_id, content, is_approved)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [parentCheck.rows[0].curriculum_id, commentId, req.user!.id, content, req.user!.role === 'superadmin']
    );

    res.status(201).json({ 
      success: true, 
      data: result.rows[0],
      message: req.user!.role === 'superadmin' ? 'Reply posted' : 'Reply submitted for approval'
    });
  } catch (error) {
    next(error);
  }
});

// Approve comment (admin only)
router.post('/:id/approve', authenticate, authorize('superadmin'), async (req: AuthRequest, res, next) => {
  try {
    const result = await query(
      `UPDATE comments SET is_approved = true WHERE id = $1 AND is_approved = false RETURNING *`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Comment not found or already approved', 404);
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

// Delete comment
router.delete('/:id', authenticate, authorize('superadmin'), async (req: AuthRequest, res, next) => {
  try {
    await query('UPDATE comments SET is_deleted = true WHERE id = $1', [req.params.id]);
    res.json({ success: true, message: 'Comment deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
