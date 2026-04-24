import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const ALLOWED_COUNTRY = 'CO'

function withHtmlCachePolicy(res: NextResponse) {
  // Avoid serving stale document shell after deploy (reduces need for hard refresh)
  res.headers.set('Cache-Control', 'private, no-cache, no-store, must-revalidate, max-age=0')
  res.headers.set('Pragma', 'no-cache')
  return res
}

export function middleware(request: NextRequest) {
  const restrictByCountry = process.env.RESTRICT_COUNTRY === 'true'
  if (!restrictByCountry) {
    return withHtmlCachePolicy(NextResponse.next())
  }

  const country =
    request.geo?.country ??
    request.headers.get('x-vercel-ip-country') ??
    request.headers.get('cf-ipcountry')

  if (country && country !== ALLOWED_COUNTRY) {
    return new NextResponse(
      'Acceso no disponible desde tu región. Este sitio está restringido a Colombia.',
      {
        status: 403,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      }
    )
  }

  return withHtmlCachePolicy(NextResponse.next())
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images|css|js|emails).*)',
  ],
}
