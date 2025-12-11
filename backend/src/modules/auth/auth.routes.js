import { Router } from 'express';
import authController from './auth.controller.js';

const router = Router();

router.get('/verify-email/:token', authController.verifyEmail);
router.post('/resend-verification-email', authController.resendVerificationEmail);

export default router;