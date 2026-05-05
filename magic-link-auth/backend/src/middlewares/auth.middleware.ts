// src/middlewares/auth.middleware.ts
import type { Request, Response, NextFunction } from 'express';
// import { verifySession } from '../services/session.service';

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization || '';
    const [, token] = authHeader.split(' '); // 'Bearer <token>' se token nikala

    if (!token) {
      return res.status(401).json({ message: 'Missing Authorization header' });
    }

    // const session = await verifySession(token);

    // if (!session) {
    //   return res.status(401).json({ message: 'Invalid or expired session' });
    // }

    // // yahan TS ko batana padega ki req.user exist karega (type extend karke, neeche explain)
    // (req as any).user = session;

    return next();
  } catch (err) {
    return next(err);
  }
}