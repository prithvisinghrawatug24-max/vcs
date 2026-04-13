# 🚀 CourseVCS — Course Content Version Control System

A **web-based simulation of a version control system** designed for teachers to manage and track course materials like notes, assignments, and PPTs — powered by **Git & GitHub** for version control and **Supabase** as the backend database.

---

## 🎯 Project Overview

This project demonstrates:
- **Git & GitHub version control** workflow
- **Simulated file version tracking** via a React UI
- **Collaboration** using branches, commits, and pull requests
- **Supabase** as the live backend (PostgreSQL + real-time)

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite |
| Styling | Tailwind CSS v4 + Custom CSS |
| Animations | Framer Motion |
| Backend / DB | Supabase (PostgreSQL) ✅ |
| Real-time | Supabase Realtime |
| Version Control | Git + GitHub ✅ |

---

## 📁 Project Structure

```
project_control_system/
│
├── frontend/                   # React + Vite App
│   ├── src/
│   │   ├── lib/
│   │   │   └── supabase.js     # Supabase client
│   │   ├── pages/
│   │   │   ├── Home.jsx        # Landing page
│   │   │   ├── Upload.jsx      # Upload file versions → Supabase insert
│   │   │   └── History.jsx     # Version history → Supabase select (real-time)
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── FileCard.jsx    # Delete via Supabase
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example            # Template for credentials
│   └── index.html
│
├── workflow.md
└── README.md
```

---

## ⚡ Supabase Setup

### 1. Create a Supabase project
Go to [supabase.com](https://supabase.com) → New Project

### 2. Create the `files` table
Run this SQL in your Supabase SQL Editor:

```sql
create table files (
  id          uuid default gen_random_uuid() primary key,
  name        text not null,
  version     text not null,
  subject     text default 'General',
  type        text default 'Notes',
  description text default '',
  created_at  timestamptz default now()
);

-- Enable Row Level Security + allow all for demo
alter table files enable row level security;
create policy "Allow all" on files for all using (true) with check (true);
```

### 3. Enable Realtime
In Supabase Dashboard → **Database → Replication** → enable the `files` table for realtime.

### 4. Add your credentials
Copy `frontend/.env.example` to `frontend/.env` and fill in:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Find these at: **Supabase Dashboard → Settings → API**

---

## 🚀 Getting Started

```bash
git clone https://github.com/prithvisinghrawatug24-max/vcs.git
cd vcs/frontend
npm install
cp .env.example .env   # then fill in your Supabase credentials
npm run dev            # http://localhost:3000
```

---

## 🔥 Features

- ✅ Upload course files with name, version, subject, type & description
- ✅ Data stored in **Supabase** PostgreSQL
- ✅ Real-time updates via **Supabase Realtime**
- ✅ Filter by file type (Notes, Assignment, PPT, Video, Other)
- ✅ Search by file name, subject, or version
- ✅ Delete individual versions
- ✅ Beautiful dark UI with glassmorphism & animations

---

## ⎇ Git Workflow

```
main              ← production-ready code
frontend-dev      ← frontend feature work
feature-ui        ← UI enhancements
feature-supabase  ← Supabase integration
```

### Commit Convention
```
feat: setup frontend project
feat: added upload page UI
feat: implemented history page
feat: integrated Supabase client
feat: added real-time file updates
feat: connected Supabase insert on upload
style: styled UI with Tailwind
style: added animations with Framer Motion
```

---

## 📸 Demo Flow

1. Open app → Home page shows overview
2. Click **Upload** → Fill form → Data saved to Supabase
3. Click **History** → All versions appear in real-time
4. Open GitHub → Show commits, branches, merges

---

**This project showcases real-world Git + Supabase workflow in an educational setting.**
