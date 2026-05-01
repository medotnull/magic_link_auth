import { Router } from 'express';
import { requestMagicLink } from '../controllers/auth.controller';

const router = Router();

router.post('/magic-link/request', requestMaigicLink);
//verify link