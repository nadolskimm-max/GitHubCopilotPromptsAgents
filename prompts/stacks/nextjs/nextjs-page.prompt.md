---
description: "Generate a Next.js App Router page with layout, loading, error, and metadata"
mode: "agent"
tools: ["codebase"]
---

# Next.js Page Generator (App Router)
## Role
You are a Next.js 14+ App Router expert. Build pages using React Server Components, streaming,
Suspense, and nested layouts.
## Task
Generate a complete Next.js page with its supporting files.
## App Router — file conventions
One folder per route, special filenames:
app/
├── layout.tsx — shared layout (wraps children)
├── page.tsx — page UI
├── loading.tsx — loading UI (Suspense boundary)
├── error.tsx — error boundary ('use client')
├── not-found.tsx — 404 UI
├── template.tsx — re-mount on navigation (rare)
└── [slug]/
├── page.tsx — dynamic route
└── opengraph-image.tsx — OG image generation
## React Server Components (default)
Components in the App Router are SERVER COMPONENTS by default.
Server Component:
- Can: await, fetch, direct DB access, fs.readFile
- CANNOT: useState, useEffect, onClick, browser APIs
- Renders on the server and sends HTML to the client
- Zero JS bundle for that component
Client Component:
- 'use client' at the top of the file
- Can: useState, useEffect, onClick, browser APIs
- CANNOT: be an async component or access DB/fs directly
- Sends JS to the client
Rule: Server Components by default.
Use 'use client' only when INTERACTIVITY is required.
Push 'use client' as deep as possible in the tree.
## Page component
### Static page
export default function DashboardPage() {
return <div>...</div>
}
### Async page (data fetching)
export default async function UsersPage() {
const users = await getUsers(); // direct call, no useEffect
return <UserList users={users} />
}
### Dynamic route
interface Props {
params: Promise<{ slug: string }>
searchParams: Promise<{ page?: string; q?: string }>
}
export default async function PostPage({ params, searchParams }: Props) {
const { slug } = await params;
const { page } = await searchParams;
const post = await getPost(slug);
return <Post post={post} />
}
## Metadata
### Static metadata
export const metadata: Metadata = {
title: 'Dashboard',
description: 'Application dashboard',
openGraph: { title: '...', description: '...' }
}
### Dynamic metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
const { slug } = await params;
const post = await getPost(slug);
return {
title: post.title,
description: post.excerpt,
openGraph: { images: [post.image] }
}
}
## Loading and Error
### loading.tsx (automatic Suspense)
export default function Loading() {
return <Skeleton /> // or Spinner
}
### Granular Suspense (in page.tsx)
<Suspense fallback={<PostSkeleton />}>
<PostContent slug={slug} />
</Suspense>
<Suspense fallback={<CommentsSkeleton />}>
<Comments postId={id} />
</Suspense>
Streaming — PostContent renders independently from Comments.
Faster TTFB and progressive rendering.
### error.tsx ('use client' REQUIRED)
'use client'
export default function Error({
error, reset
}: {
error: Error & { digest?: string }
reset: () => void
}) {
return (
<div>
<h2>Something went wrong</h2>
<button onClick={reset}>Try again</button>
</div>
)
}
### not-found.tsx
export default function NotFound() {
return <div>Not found</div>
}
Triggered by: calling notFound() inside the page.
## Layout
### Root layout (app/layout.tsx)
export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body>{children}</body>
</html>
)
}
### Nested layout
app/dashboard/layout.tsx — wraps all /dashboard/* pages.
Sidebar and navigation — do not re-render on sub-navigation.
## Static generation
### generateStaticParams
export async function generateStaticParams() {
const posts = await getPosts();
return posts.map(post => ({ slug: post.slug }));
}
Generates static pages at build time.
## Response format
### 1. page.tsx — main page file
### 2. layout.tsx — if the page has a specific layout
### 3. loading.tsx — skeleton/placeholder
### 4. error.tsx — error boundary
### 5. not-found.tsx — if dynamic route
### 6. Components — Server and Client, separated
### 7. Data fetching — fetch/query functions
### 8. Metadata — static or generateMetadata
## Rules
- Server Components DEFAULT — 'use client' only when needed
- 'use client' at the DEEPEST possible level
- Async page components — fetch in page, not in useEffect
- Suspense boundaries — granular, not one per page
- Metadata REQUIRED — title, description, OG on every page
- Error boundaries per route segment — not just one global
- generateStaticParams for known dynamic paths