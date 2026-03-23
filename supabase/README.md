# Supabase Deployment Guide

## Deployment Instructions

### Option 1: Supabase Dashboard (Recommended for beginners)

1. **Go to [Supabase](https://supabase.com) and create a new project**
   - Click "New Project"
   - Fill in your organization and database details
   - Wait for the project to be provisioned (2-5 minutes)

2. **Get your credentials**
   - Go to **Project Settings** → **API**
   - Copy the `Project URL` and `anon public` key

3. **Run the SQL migration**
   - Go to **SQL Editor** in the Supabase dashboard
   - Click "New Query"
   - Copy and paste the entire content of `schema.sql`
   - Click "Run" to execute

4. **Configure your environment**
   - Create a `.env` file in your project root:
   ```env
   VITE_SUPABASE_URL=your_project_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

---

### Option 2: Supabase CLI (Recommended for teams/production)

1. **Install Supabase CLI**
   ```bash
   npm install -g supabase
   # or
   bun install -g supabase
   ```

2. **Login to Supabase**
   ```bash
   supabase login
   ```

3. **Initialize Supabase in your project** (if not already done)
   ```bash
   supabase init
   ```

4. **Link to your Supabase project**
   ```bash
   supabase link --project-ref your_project_ref
   ```
   - Find your project ref in the dashboard URL: `https://supabase.com/dashboard/project/<ref>`

5. **Push the migration**
   ```bash
   supabase db push
   ```

---

## Table Overview

| Table | Description | Web Page Usage |
|-------|-------------|----------------|
| `profiles` | User profiles (auto-created on signup) | Dashboard header, settings page |
| `categories` | Skill categories (6 Chinese categories) | CreateSkill, Marketplace filters |
| `skills` | Skills/creations marketplace items | SkillCard, Marketplace, SkillDetail |
| `reviews` | User reviews for skills | SkillDetail, ratings |
| `saved_skills` | User favorites/saved skills | Dashboard → 我的收藏 |
| `messages` | User-to-user messaging | Dashboard → 消息中心 |
| `projects` | Project tracking | Dashboard → 我的项目 |
| `activities` | User activity feed | Dashboard → 近期动态 |
| `transactions` | Earnings/Payments records | Dashboard → 收益统计 → 交易记录 |

---

## Row Level Security (RLS)

All tables have RLS enabled. Here's a summary:

- **profiles**: Public read, users can update own
- **categories**: Public read
- **skills**: Public read, authenticated users can create, owners can update/delete
- **reviews**: Public read, authenticated users can create, owners can update/delete
- **saved_skills**: Users can only access their own
- **messages**: Only sender/receiver can access
- **projects**: Owners can fully manage their own
- **activities**: Users can view own activities
- **transactions**: Users can view own transactions

---

## Verification

After deployment, verify the setup:

```sql
-- Check tables exist
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- Check categories were seeded
SELECT * FROM categories;

-- Check RLS is enabled
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public';
```

---

## Troubleshooting

### "permission denied for schema"
Make sure you're running as a user with proper permissions (default is postgres role).

### "relation already exists"
The schema uses `IF NOT EXISTS` clauses, but if you're getting errors, you may need to drop existing tables first (development only):
```sql
DROP TABLE IF EXISTS transactions, activities, messages, saved_skills, reviews, skills, categories, profiles CASCADE;
```

### Auth users not creating profiles
The trigger should auto-create profiles on signup. If it's not working, ensure the trigger exists:
```sql
SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
```
