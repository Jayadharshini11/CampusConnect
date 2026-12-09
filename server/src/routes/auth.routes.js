import { Router } from 'express';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import User from '../models/User.model.js';
import College from '../models/College.model.js';
import * as authController from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { authLimiter } from '../middleware/rateLimit.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  registerSchema,
  loginSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '../validators/auth.validator.js';

const router = Router();

router.get('/google', (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) {
    return res.status(500).json({ success: false, message: 'Google OAuth not configured' });
  }
  const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'http';
  const redirectUri = `${protocol}://${req.get('host')}/api/v1/auth/google/callback`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'select_account',
  });
  return res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
});

router.get('/google/callback', async (req, res) => {
  const frontendUrl =
    env.corsOrigins.find((o) => o.startsWith('https://')) || env.corsOrigins[0] || 'http://localhost:5173';
  try {
    const { code } = req.query;
    if (!code) return res.redirect(`${frontendUrl}/login?error=google_auth_failed`);

    const protocol = req.headers['x-forwarded-proto'] || req.protocol || 'http';
    const redirectUri = `${protocol}://${req.get('host')}/api/v1/auth/google/callback`;

    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: String(code),
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });
    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) {
      return res.redirect(`${frontendUrl}/login?error=google_token_failed`);
    }

    const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await userRes.json();
    if (!profile.email) {
      return res.redirect(`${frontendUrl}/login?error=google_email_missing`);
    }

    let user = await User.findOne({ email: profile.email.toLowerCase() });
    if (!user) {
      let college = await College.findOne({ isActive: true });
      if (!college) {
        college = await College.create({ name: 'CampusConnect', code: 'CC', isActive: true });
      }
      user = await User.create({
        name: profile.name || profile.email.split('@')[0],
        email: profile.email.toLowerCase(),
        passwordHash: `google_oauth_${Date.now()}_${Math.random()}`,
        collegeId: college._id,
        avatarUrl: profile.picture || '',
      });
    }

    const accessToken = jwt.sign(
      { sub: user._id.toString(), role: user.role, collegeId: user.collegeId?.toString() || null },
      env.jwtAccessSecret,
      { expiresIn: env.jwtAccessExpiresIn }
    );
    return res.redirect(`${frontendUrl}/login?token=${encodeURIComponent(accessToken)}`);
  } catch {
    return res.redirect(`${frontendUrl}/login?error=google_auth_error`);
  }
});

router.post('/register', authLimiter, validate(registerSchema), authController.register);
router.post('/login', authLimiter, validate(loginSchema), authController.login);
router.post('/refresh', authLimiter, authController.refresh);
router.post('/logout', authController.logout);
router.get('/me', authenticate, authController.getMe);
router.patch(
  '/change-password',
  authenticate,
  validate(changePasswordSchema),
  authController.changePassword
);
router.post(
  '/forgot-password',
  authLimiter,
  validate(forgotPasswordSchema),
  authController.forgotPassword
);
router.post(
  '/reset-password',
  authLimiter,
  validate(resetPasswordSchema),
  authController.resetPassword
);

export default router;
