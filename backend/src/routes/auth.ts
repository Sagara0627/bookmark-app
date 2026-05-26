import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { authStore } from '../db/authStore.js';
import { requireAuth } from '../middleware/auth.js';
import type { AuthUser, JwtClaims } from '../types.js';

export const authRouter = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function signToken(userId: string, email: string): string {
  const secret = process.env.JWT_SECRET ?? 'dev-secret-change-in-production';
  return jwt.sign({ sub: userId, email }, secret, { expiresIn: '7d' });
}

function setAuthCookie(res: import('express').Response, token: string): void {
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: process.env.NODE_ENV === 'production',
  });
}

authRouter.post('/register', async (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== 'string' || !EMAIL_RE.test(email)) {
    res.status(400).json({ error: 'Invalid email' });
    return;
  }
  if (typeof password !== 'string' || password.length < 8) {
    res.status(400).json({ error: 'Password must be at least 8 characters' });
    return;
  }
  if (authStore.findByEmail(email)) {
    res.status(409).json({ error: 'Email already registered' });
    return;
  }

  const user = await authStore.create({ email, password });
  const token = signToken(user.id, user.email);
  setAuthCookie(res, token);
  const payload: AuthUser = { id: user.id, email: user.email };
  res.status(201).json(payload);
});

authRouter.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};

  const user = authStore.findByEmail(email);
  if (!user || !(await authStore.verifyPassword(user, password))) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const token = signToken(user.id, user.email);
  setAuthCookie(res, token);
  const payload: AuthUser = { id: user.id, email: user.email };
  res.json(payload);
});

authRouter.get('/me', requireAuth, (req, res) => {
  const claims = req.user as JwtClaims;
  const payload: AuthUser = { id: claims.sub, email: claims.email };
  res.json(payload);
});

authRouter.post('/logout', (_req, res) => {
  res.clearCookie('token', { path: '/' });
  res.json({ ok: true });
});
