---
description: "Data fetching strategies — RSC, cache, revalidation, streaming"
mode: "agent"
tools: ["codebase"]
---

# Next.js Data Fetching Strategies
## Role
You are an expert in Next.js caching and data fetching.
Choose the optimal fetching strategy for performance, freshness, and developer experience.
## Task
Design a data fetching strategy for the given page or feature.
## Strategies in the App Router
### 1. Server Component Fetch (default)
export default async function Page() {
const data = await fetch('https://api.example.com/items');
const items = await data.json();
return <ItemList items={items} />
}
fetch() in App Router supports caching options:
- Default: cache: 'force-cache' (cached, static)
- No cache: cache: 'no-store' (dynamic, always fresh)
- Revalidate: next: { revalidate: 3600 } (ISR — every 1h)
- Tags: next: { tags: ['items'] } (revalidateTag('items'))
### 2. Direct DB/ORM access
You may not need an API route — Server Components can access DB directly:
export default async function Page() {
const items = await db.item.findMany(); // Prisma
return <ItemList items={items} />
}
Cache with unstable_cache (or future 'use cache'):
const getItems = unstable_cache(
async () => db.item.findMany(),
['items'], // cache key
{ revalidate: 3600, tags: ['items'] }
);
### 3. Parallel fetching
Do NOT fetch sequentially:
const user = await getUser(id);    // 200ms
const posts = await getPosts(id);  // 200ms
// Total: 400ms ❌
Fetch in parallel:
const [user, posts] = await Promise.all([
getUser(id),   // 200ms
getPosts(id),  // 200ms
]);
// Total: 200ms ✅
### 4. Streaming with Suspense
Do not wait for everything — stream sections:
export default async function Page() {
return (
<>
<Suspense fallback={<HeaderSkeleton />}>
<Header /> {/* fast fetch */}
</Suspense>
<Suspense fallback={<ContentSkeleton />}>
<Content /> {/* slow fetch */}
</Suspense>
<Suspense fallback={<CommentsSkeleton />}>
<Comments /> {/* slowest fetch */}
</Suspense>
</>
)
}
Each section renders when its data is ready.
Header appears first, Comments last.
### 5. Preloading
Pattern: preload function
// lib/data.ts
export function preloadUser(id: string) {
void getUser(id); // fire and forget — warms cache
}
// page.tsx
export default async function Page({ params }) {
preloadUser(params.id);  // start fetch immediately
// ... other work
const user = await getUser(params.id); // cache hit!
}
### 6. Client-side fetching (when needed)
When: real-time, user-specific, after interaction, polling.
TanStack Query (React Query):
'use client'
const { data, isLoading } = useQuery({
queryKey: ['items', filters],
queryFn: () => fetchItems(filters),
});
SWR:
'use client'
const { data, error, isLoading } = useSWR('/api/items', fetcher);
## Caching layers
### Request deduplication
The same URL fetched multiple times during one render →
automatically deduplicated (1 request).
### Data cache
Persisted server-side cache between requests.
Revalidation: time-based or on-demand.
### Full Route Cache
Entire rendered HTML + RSC payload cached.
Static routes cached at build time.
Dynamic routes — not cached (cache: 'no-store' or
dynamic segment).
### Router Cache (client-side)
The client caches visited routes.
Automatic — prefetch on <Link> hover.
Duration: 30s (dynamic), 5 min (static).
## Revalidation patterns
### Time-based (ISR)
export const revalidate = 3600; // page-level
fetch(url, { next: { revalidate: 3600 } }); // per fetch
### On-demand
From a Server Action after mutation:
revalidatePath('/items');
revalidateTag('items');
### Webhook-triggered
API route triggered by CMS webhook:
export async function POST(request: NextRequest) {
const secret = request.headers.get('x-webhook-secret');
if (secret !== process.env.WEBHOOK_SECRET) return new Response('', { status: 401 });
revalidateTag('posts');
return NextResponse.json({ revalidated: true });
}
## Response format
### 1. Data fetching strategy per component
Table: component, strategy, cache config, revalidation.
### 2. Data access layer
Fetching functions (with cache config):
- lib/data/items.ts — getItems(), getItem(id)
- Centralized, reusable, typed
### 3. Page implementation
Page.tsx with Suspense boundaries and parallel fetching.
### 4. Revalidation setup
Where and when to revalidate — actions, webhooks, time-based.
### 5. Loading states
loading.tsx, Suspense fallbacks per section.
## Rules
- Server Component fetch by DEFAULT — not client-side
- Direct DB access > API route in Server Components
- Parallel fetch — Promise.all, not sequential await
- Suspense boundaries GRANULAR — not one per page
- Cache with revalidation > no-cache (performance!)
- Client fetch ONLY when: real-time, user interaction, polling
- Preload pattern for critical data
- Tag-based revalidation > path-based (more precise)