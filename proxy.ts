import { NextRequest, NextResponse } from "next/server"

const publicRoute = ["/login"]
const protectedRoute = ['/', "/dashboard/"]


export default function proxy(req: NextRequest) {
    const token = req.cookies.get("access_token")?.value
    const path = req.nextUrl.pathname

    const isPublic = publicRoute.some(
        (route) => path === route || path.startsWith(`${route}/`)
    )
    const isProtected = protectedRoute.some(
        (route) => path === route || path.startsWith(`${route}/`)
    )

    if (isProtected && !token) {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    if (isPublic && token) {
        return NextResponse.redirect(new URL("/dashboard", req.url))
    }

    return NextResponse.next()
}


export const config = {
    // Mengecualikan API routes, Next.js static files, dan assets
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}