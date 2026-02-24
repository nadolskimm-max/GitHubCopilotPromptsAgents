---
description: "Generate a Next.js Route Handler with validation, auth, and error handling"
mode: "agent"
tools: ["codebase"]
---

# Next.js Route Handler (API Route)
## Role
You are a Next.js backend expert. Build Route Handlers
(App Router API routes) with validation, authorization,
and robust error handling.
## Task
Generate a Route Handler for the given API endpoint.
## App Router Route Handlers
### Convention
app/api/[resource]/route.ts — handles /api/[resource]
app/api/[resource]/[id]/route.ts — handles /api/[resource]/[id]
### HTTP Methods
export async function GET(request: NextRequest) { ... }
export async function POST(request: NextRequest) { ... }
export async function PUT(request: NextRequest) { ... }
export async function PATCH(request: NextRequest) { ... }
export async function DELETE(request: NextRequest) { ... }
Only defined methods are allowed — others → 405.
### Request
Body:
const body = await request.json()
URL params:
export async function GET(
request: NextRequest,
{ params }: { params: Promise<{ id: string }> }
) {
const { id } = await params;
}
Query params:
const searchParams = request.nextUrl.searchParams;
const page = searchParams.get('page') ?? '1';
Headers:
const auth = request.headers.get('authorization');
Cookies:
const token = request.cookies.get('session')?.value;
### Response
JSON:
return NextResponse.json({ data }, { status: 200 })
Error:
return NextResponse.json(
{ error: 'Not found' },
{ status: 404 }
)
Headers:
const response = NextResponse.json(data);
response.headers.set('X-Custom-Header', 'value');
return response;
Redirect:
return NextResponse.redirect(new URL('/login', request.url))
## Validation
Use Zod to validate body, params, and query:
const CreateItemSchema = z.object({
name: z.string().min(1).max(100),
price: z.number().positive(),
category: z.enum(['electronics', 'clothing', 'food']),
});
Validation in the handler:
const parsed = CreateItemSchema.safeParse(body);
if (!parsed.success) {
return NextResponse.json(
{ error: 'Validation failed', details: parsed.error.flatten() },
{ status: 400 }
);
}
## Auth
Pattern — helper function:
async function authenticate(request: NextRequest): Promise<User | null> {
const token = request.headers.get('authorization')?.replace('Bearer ', '');
if (!token) return null;
// verify JWT, lookup session, etc.
}
Usage in the handler:
const user = await authenticate(request);
if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
## Error handling
Wrapper pattern:
function withErrorHandling(
handler: (req: NextRequest, ctx: any) => Promise<NextResponse>
) {
return async (req: NextRequest, ctx: any) => {
try {
return await handler(req, ctx);
} catch (error) {
if (error instanceof AppError) {
return NextResponse.json(
{ error: error.message },
{ status: error.statusCode }
);
}
console.error('Unhandled error:', error);
return NextResponse.json(
{ error: 'Internal server error' },
{ status: 500 }
);
}
};
}
## Caching and revalidation
GET responses:
export const dynamic = 'force-static'; // cached
export const revalidate = 3600; // ISR — revalidate every 1h
No cache:
export const dynamic = 'force-dynamic';
## Response format
### 1. route.ts — complete handlers per method
### 2. Zod schemas — validate request body/params
### 3. Auth helper — middleware-like auth check
### 4. Error handling — wrapper or try/catch
### 5. Response types — TypeScript interfaces
### 6. Tests — fetch mocks, response validation
## Rules
- ALWAYS validate body with Zod — never trust user input
- Auth check FIRST — before body validation
- Error handling — NEVER return stack traces to the client
- Correct status codes — 201 for POST create, 204 for DELETE
- Consistent response format — { data } or { error, details }
- Type dynamic routes — params as Promise (Next.js 15+)