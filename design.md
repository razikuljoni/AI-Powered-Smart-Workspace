# Design Specification: AI-Powered Smart Workspace Hub

## 1. Project Vision & Architecture Overview
A high-performance, responsive workspace hub that aggregates, links, and intelligently indexes project data and system tasks. The application operates entirely via a serverless/edge stack optimized for instant interactivity, smooth spatial UI animations, and automated agent orchestration.

### Tech Stack Blueprint
* **Frontend Framework:** Next.js (App Router, React server components)
* **Styling Engine:** Tailwind CSS
* **Animation System:** Framer Motion (Fluid layout transitions, asymmetric physics)
* **Icons & Visuals:** `lucide-react` for iconography, `recharts` for sculptural data visualizations
* **Backend & Subscriptions:** Supabase (PostgreSQL engine, Real-time change vectors, Native Row-Level Security)
* **Primary Intelligence Agent:** DeepSeek V4 Flash Free (Routed via custom Next.js API endpoints, utilizing its 128K token max output window for detailed document analysis and context building).

---

## 2. Global UI/UX Design Token Specifications
The theme targets an elite, distraction-free creative atmosphere. Rigid dashboard grids are discarded in favor of floating cards, asymmetrical groupings, and dynamic, interactive typography layers.

```tailwind
// Global Token Architecture Mapping
Background:     bg-slate-950 or bg-charcoal-900 (#0B0F19)
Card Surfaces:  bg-slate-900/40 backdrop-blur-md border border-slate-800/60
Primary Accent: text-amber-500 / border-amber-600 (Muted Elite Gold)
Active Accent:  text-emerald-500 / bg-emerald-500/10 (Rich Emerald)

```

### Layout Shell Structure

1. **Sidebar Nav (Left Pinned):** Fixed minimalist ribbon (64px width). Collapsible or textless icons: Dashboard, Projects, Notes, AI Analytics.
2. **Workspace Grid (Fluid Main View):** 1-column layout on mobile, dynamic 3-column masonry view on widescreen dashboards. Smooth Framer Motion transitions move content elements naturally when resized or shifted.

---

## 3. Database Schema (Supabase / PostgreSQL)

Ensure these schemas are instantiated precisely.

```sql
-- 1. EXTENSIONS
create extension if not exists "uuid-ossp";

-- 2. PROJECTS TABLE
create table public.projects (
    id uuid default uuid_generate_v4() primary key,
    user_id uuid references auth.users(id) on delete cascade,
    title text not null,
    description text,
    status text default 'planning' check (status in ('planning', 'active', 'paused', 'completed')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. NOTES & TASKS TABLE
create table public.notes (
    id uuid default uuid_generate_v4() primary key,
    project_id uuid references public.projects(id) on delete cascade,
    title text not null,
    content text,
    ai_tags text[] default '{}',
    ai_summary text,
    is_completed boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Realtime Subscriptions on updates
alter table public.projects replica identity full;
alter table public.notes replica identity full;

```

---

## 4. AI Orchestration Engine (`app/api/ai/route.ts`)

This API endpoint handles payload structure formatting to deliver structural contexts directly to **DeepSeek V4 Flash Free**.

```typescript
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { taskContext, payloadText } = await req.json();

    // Call OpenCode/DeepSeek free routing system endpoint 
    const response = await fetch("https://api.opencode.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENCODE_API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek-v4-flash-free",
        messages: [
          {
            role: "system",
            content: "You are the advanced processing brain of an elite workspace. Output structural markdown, intelligent arrays of string metadata tags, and actionable tasks. Maximize your high token output limit efficiently."
          },
          {
            role: "user",
            content: `Context: ${taskContext}\n\nAnalyze this data: ${payloadText}`
          }
        ],
        temperature: 0.3
      })
    });

    const data = await response.json();
    return NextResponse.json({ result: data.choices[0].message.content });
  } catch (error) {
    return NextResponse.json({ error: "Agent routing failure" }, { status: 500 });
  }
}

```

---

## 5. Sequential Execution Implementation Tasks

### Phase 1: Environment Initialization

* [ ] Configure Next.js directory using TypeScript strict configurations.
* [ ] Bind `@supabase/supabase-js` initialization to a clean wrapper client in `lib/supabaseClient.ts`.
* [ ] Configure root `layout.tsx` injection with global canvas styling (`bg-slate-950 text-slate-100`).

### Phase 2: Core Workspace UI Assembly

* [ ] Construct responsive left sidebar wrapper navigation.
* [ ] Create dashboard view main grid utilizing asynchronous server fetch components.
* [ ] Build beautiful component panels for project cards with soft hover states (`whileHover={{ y: -4 }}`).

### Phase 3: Live Sync & Data Pipeline

* [ ] Bind state managers to Supabase real-time handlers (`supabase.channel()`) to live-stream additions and task edits across clients instantly.
* [ ] Implement creation fields for immediate project and note injection.

### Phase 4: Intelligence Layer Hookup

* [ ] Finalize API route processing pipelines for incoming node text data.
* [ ] Build UI component "Analyze with DeepSeek" trigger buttons on text containers that populate summaries and generate visual tags instantly into the UI.
* [ ] Wire up a clean graphical tracking window using `recharts` to render sculptural metric layouts of project progress and metadata densities over time.