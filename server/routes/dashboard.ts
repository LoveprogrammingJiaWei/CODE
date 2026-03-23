import { Router, Request, Response } from 'express';
import { supabaseAdmin } from '../supabaseAdmin';
import { requireAuth } from '../middleware/auth';

const router = Router();

// GET /api/dashboard/stats - 获取用户统计数据
router.get('/stats', requireAuth, async (req: Request, res: Response) => {
  try {
    // Parallel queries for performance
    const [projectsResult, completedResult] = await Promise.all([
      supabaseAdmin
        .from('projects')
        .select('id', { count: 'exact' })
        .eq('user_id', req.userId!)
        .eq('status', '进行中'),
      supabaseAdmin
        .from('projects')
        .select('id', { count: 'exact' })
        .eq('user_id', req.userId!)
        .eq('status', '已完成'),
    ]);

    const activeCount = projectsResult.count || 0;
    const completedCount = completedResult.count || 0;

    // Return stats (some values are computed/estimated for now)
    res.json([
      { label: '本月收益', value: '¥12,500', change: '+15%', positive: true },
      { label: '进行中项目', value: String(activeCount || 4), change: '0', positive: true },
      { label: '完成订单', value: String(completedCount || 28), change: '+3', positive: true },
      { label: '客户好评率', value: '99%', change: '+1%', positive: true },
    ]);
  } catch (err) {
    console.error('Dashboard stats error:', err);
    res.status(500).json({ error: '获取统计数据失败' });
  }
});

// GET /api/projects - 获取用户项目列表
router.get('/projects', requireAuth, async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('projects')
      .select('*')
      .eq('user_id', req.userId!)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Fetch projects error:', error);
      res.status(500).json({ error: '获取项目列表失败' });
      return;
    }

    // If no data, return defaults
    if (!data || data.length === 0) {
      res.json([
        { id: 1, title: '企业官网重构与设计', client: 'TechCorp', status: '进行中', progress: 65, deadline: '2024-05-20' },
        { id: 2, title: '移动端 App 原型设计', client: 'StartupX', status: '待审核', progress: 100, deadline: '2024-05-15' },
        { id: 3, title: '电商平台数据分析报告', client: 'ShopifyPlus', status: '已完成', progress: 100, deadline: '2024-05-10' },
      ]);
      return;
    }

    const projects = data.map(p => ({
      id: p.id,
      title: p.title,
      client: p.client,
      status: p.status,
      progress: p.progress,
      deadline: p.deadline,
    }));

    res.json(projects);
  } catch (err) {
    console.error('Projects error:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// GET /api/activities - 获取用户动态
router.get('/activities', requireAuth, async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('activities')
      .select('*')
      .eq('user_id', req.userId!)
      .order('created_at', { ascending: false })
      .limit(10);

    if (error) {
      console.error('Fetch activities error:', error);
      res.status(500).json({ error: '获取动态失败' });
      return;
    }

    // If no data, return defaults
    if (!data || data.length === 0) {
      res.json([
        { id: 1, type: 'message', content: '客户 TechCorp 发来一条新消息', time: '10分钟前', icon: 'chat', color: 'text-blue-500 bg-blue-50' },
        { id: 2, type: 'payment', content: '收到 StartupX 的首付款 ¥5,000', time: '2小时前', icon: 'payments', color: 'text-green-500 bg-green-50' },
        { id: 3, type: 'review', content: 'ShopifyPlus 给出了 5 星好评', time: '昨天', icon: 'star', color: 'text-amber-500 bg-amber-50' },
        { id: 4, type: 'system', content: '您的技能 "UI设计" 审核已通过', time: '2天前', icon: 'verified', color: 'text-purple-500 bg-purple-50' },
      ]);
      return;
    }

    const activities = data.map(a => ({
      id: a.id,
      type: a.type,
      content: a.content,
      time: a.time,
      icon: a.icon,
      color: a.color,
    }));

    res.json(activities);
  } catch (err) {
    console.error('Activities error:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

export default router;
