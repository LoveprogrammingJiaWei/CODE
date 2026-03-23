import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../supabaseAdmin';
import { requireAuth } from '../middleware/auth';

const router = Router();

// GET /api/skills - 获取所有技能（公开）
router.get('/', async (req: Request, res: Response) => {
  try {
    const { category, search, sort } = req.query;

    let query = supabaseAdmin
      .from('skills')
      .select('*');

    // 分类筛选
    if (category && category !== 'all') {
      query = query.eq('category_id', category as string);
    }

    // 搜索
    if (search) {
      const s = search as string;
      query = query.or(`title.ilike.%${s}%,author.ilike.%${s}%`);
    }

    // 排序
    if (sort === 'highest_rated') {
      query = query.order('rating', { ascending: false });
    } else if (sort === 'popular') {
      query = query.order('reviews', { ascending: false });
    } else {
      query = query.order('created_at', { ascending: false });
    }

    const { data, error } = await query;

    if (error) {
      console.error('Fetch skills error:', error);
      res.status(500).json({ error: '获取技能列表失败' });
      return;
    }

    // Map DB field names to frontend field names
    const skills = (data || []).map(skill => ({
      id: skill.id,
      title: skill.title,
      author: skill.author,
      rating: Number(skill.rating),
      reviews: skill.review_count || 0,
      price: skill.price,
      tags: skill.tags || [],
      image: skill.image,
      avatar: skill.avatar,
      categoryId: skill.category_id,
    }));

    res.json(skills);
  } catch (err) {
    console.error('Skills error:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// POST /api/skills - 创建技能（需登录）
router.post('/', requireAuth, async (req: Request, res: Response) => {
  try {
    const { title, categoryId, price, description, tags } = req.body;

    if (!title || !categoryId || !price) {
      res.status(400).json({ error: '标题、分类和价格为必填项' });
      return;
    }

    // Fetch user profile for author name
    const { data: profile } = await supabaseAdmin
      .from('user_profiles')
      .select('name, avatar')
      .eq('id', req.userId)
      .single();

    const { data, error } = await supabaseAdmin.from('skills').insert({
      title,
      author: profile?.name || '匿名用户',
      rating: 0,
      review_count: 0,
      price,
      description,
      tags: tags || [],
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      avatar: profile?.avatar || `https://i.pravatar.cc/150?u=${req.userId}`,
      category_id: categoryId,
      author_id: req.userId,
    }).select().single();

    if (error) {
      console.error('Create skill error:', error);
      res.status(500).json({ error: '创建技能失败' });
      return;
    }

    res.status(201).json({
      id: data.id,
      title: data.title,
      author: data.author,
      rating: Number(data.rating),
      reviews: data.review_count || 0,
      price: data.price,
      tags: data.tags,
      image: data.image,
      avatar: data.avatar,
      categoryId: data.category_id,
    });
  } catch (err) {
    console.error('Create skill error:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

export default router;
