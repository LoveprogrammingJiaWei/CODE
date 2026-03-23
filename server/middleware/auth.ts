import { Request, Response, NextFunction } from 'express';
import { createSupabaseClient } from '../supabaseAdmin';

// Extend Express Request to include user info
declare global {
  namespace Express {
    interface Request {
      userId?: string;
      accessToken?: string;
    }
  }
}

/**
 * Optional auth middleware - attaches user info if token present, but doesn't block
 */
export function optionalAuth(req: Request, _res: Response, next: NextFunction) {
  const token = extractToken(req);
  if (token) {
    req.accessToken = token;
    // We'll validate lazily when needed
  }
  next();
}

/**
 * Required auth middleware - blocks request if no valid token
 */
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = extractToken(req);
  if (!token) {
    res.status(401).json({ error: '未登录，请先登录' });
    return;
  }

  try {
    const supabase = createSupabaseClient(token);
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
      res.status(401).json({ error: '登录已过期，请重新登录' });
      return;
    }

    req.userId = user.id;
    req.accessToken = token;
    next();
  } catch {
    res.status(401).json({ error: '认证失败' });
  }
}

function extractToken(req: Request): string | undefined {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  return undefined;
}
