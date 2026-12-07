import { Router } from 'express';
import { ok } from '../utils/response.js';

const router = Router();

router.get('/health', (req, res) => ok(res, { status: 'alive' }));

// Register module routes below. One line per feature, add yours here.
// Rex:
// import authRoutes from '../modules/auth/auth.routes.js';
// router.use('/auth', authRoutes);
// Serein:
// import clueRoutes from '../modules/clues/clues.routes.js';
// router.use('/cases/:caseId/clues', clueRoutes);

export default router;
