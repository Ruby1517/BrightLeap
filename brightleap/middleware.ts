import { NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(req: Request) {
  const url = new URL(req.url)
  const token = await getToken({ req: req as any, secret: process.env.AUTH_SECRET })

  // Require auth for dashboards
  if (url.pathname.startsWith('/dashboard')) {
    if (!token) {
      url.pathname = '/auth/signin'
      return NextResponse.redirect(url)
    }

    // Role gates
    if (url.pathname.startsWith('/dashboard/parent') && token.role !== 'PARENT') {
      url.pathname = '/unauthorized'
      return NextResponse.redirect(url)
    }
    if (url.pathname.startsWith('/dashboard/child') && token.role !== 'CHILD') {
      url.pathname = '/unauthorized'
      return NextResponse.redirect(url)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}

