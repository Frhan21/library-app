<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->


RULES

- Always use TypeScript.
- Never use any.
- Prefer Server Components when data fetching is not interactive.
- Use Client Components only when necessary.
- Use feature-based architecture.
- All API calls must go through service layer.
- All forms must use React Hook Form + Zod.
- All mutations must use TanStack Query.
- Use reusable DataTable component.
- Use reusable ConfirmDialog component.
- Use reusable Form component patterns.
- Keep components under 200 lines whenever possible.
- Keep business logic outside UI components.
- Prefer composition over prop drilling.
- Create custom hooks for repetitive logic.
- Mobile-first responsive design.
- Use loading skeletons instead of spinners where possible.
- Use proper empty states and error states.
- Follow accessibility best practices.
