import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { JwtClaims } from '../types.js';

declare global {
  namespace Express {
    interface Request {
      user?: JwtClaims;
    }
  }
}

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const token = req.cookies?.token as string | undefined;
  if (!token) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    res.status(500).json({ error: 'JWT_SECRET not configured' });
    return;
  }

  try {
    const claims = jwt.verify(token, secret) as JwtClaims;
    req.user = claims;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}
