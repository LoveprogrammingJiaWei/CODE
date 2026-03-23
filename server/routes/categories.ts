import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../supabaseAdmin';

const router = Router();

// GET /api/categories - 获取所有分类（公开，可缓存）
let categoriesCache: any[] | null = null;
let categoriesCacheTime = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

router.get('/', async (_req: Request, res: Response) => {
  try {
    // Simple in-memory cache for categories (rarely change)
    const now = Date.now();
    if (categoriesCache && now - categoriesCacheTime < CACHE_TTL) {
      res.json(categoriesCache);
      return;
    }

    const { data, error } = await supabaseAdmin
      .from('categories')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Fetch categories error:', error);
      res.status(500).json({ error: '获取分类失败' });
      return;
    }

    const categories = (data || []).map(c => ({
      id: c.id,
      name: c.name,
      icon: c.icon,
    }));

    // Update cache
    categoriesCache = categories;
    categoriesCacheTime = now;

    res.json(categories);
  } catch (err) {
    console.error('Categories error:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

export default router;
