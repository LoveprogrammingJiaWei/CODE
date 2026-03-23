import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../supabaseAdmin';
import { requireAuth, optionalAuth } from '../middleware/auth';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: '邮箱和密码不能为空' });
      return;
    }

    // Create user via Supabase Auth
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,  // Auto-confirm for dev
      user_metadata: { name: name || email.split('@')[0] },
    });

    if (error) {
      res.status(400).json({ error: error.message });
      return;
    }

    // Create user profile
    const user = data.user;
    await supabaseAdmin.from('user_profiles').upsert({
      id: user.id,
      name: name || email.split('@')[0],
      title: '自由职业者',
      avatar: `https://i.pravatar.cc/150?u=${user.id}`,
    });

    // Sign in to get session
    const { data: signInData, error: signInError } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      res.status(400).json({ error: signInError.message });
      return;
    }

    // Fetch profile
    const { data: profile } = await supabaseAdmin
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    res.json({
      user: {
        id: user.id,
        name: profile?.name || name || email.split('@')[0],
        title: profile?.title || '自由职业者',
        avatar: profile?.avatar || `https://i.pravatar.cc/150?u=${user.id}`,
      },
      session: {
        access_token: signInData.session?.access_token,
        refresh_token: signInData.session?.refresh_token,
      },
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: '注册失败，请稍后重试' });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: '邮箱和密码不能为空' });
      return;
    }

    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      res.status(401).json({ error: '邮箱或密码错误' });
      return;
    }

    // Fetch profile
    const { data: profile } = await supabaseAdmin
      .from('user_profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    res.json({
      user: {
        id: data.user.id,
        name: profile?.name || data.user.user_metadata?.name || '用户',
        title: profile?.title || '自由职业者',
        avatar: profile?.avatar || `https://i.pravatar.cc/150?u=${data.user.id}`,
      },
      session: {
        access_token: data.session?.access_token,
        refresh_token: data.session?.refresh_token,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: '登录失败，请稍后重试' });
  }
});

// POST /api/auth/logout - no-op server side, client clears token
router.post('/logout', (_req: Request, res: Response) => {
  res.json({ success: true });
});

// GET /api/auth/me - get current user profile
router.get('/me', requireAuth, async (req: Request, res: Response) => {
  try {
    const { data: profile, error } = await supabaseAdmin
      .from('user_profiles')
      .select('*')
      .eq('id', req.userId)
      .single();

    if (error || !profile) {
      res.status(404).json({ error: '用户不存在' });
      return;
    }

    res.json({
      id: profile.id,
      name: profile.name,
      title: profile.title,
      avatar: profile.avatar,
    });
  } catch (err) {
    console.error('Get me error:', err);
    res.status(500).json({ error: '获取用户信息失败' });
  }
});

export default router;
