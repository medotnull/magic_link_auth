import { Router } from 'express';
import { requestMagicLink, verifyMagicLink } from '../controllers/auth.controller';

const router = Router();

router.post('/magic-link/request', requestMagicLink);
router.post('/magic-link/verify', verifyMagicLink)

export default router;