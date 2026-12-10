import { NextResponse, type NextRequest } from 'next/server'
import { ELECTRICAL_KIT, KIT_SUBDOMAINS, ROOT_DOMAIN } from '@/lib/kits'
import { inDevelopmentKitsVisible, plumbingKitLive } from '@/lib/kit-access'

function safeEqual(a: string, b: string) {
  const left = new TextEncoder().encode(a)
  const right = new TextEncoder().encode(b)
  let diff = left.length ^ right.length
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    diff |= (left[i] ?? 0) ^ (right[i] ?? 0)
  }
  return diff === 0
}

function readCredentials(header: string | null) {
  if (!header?.startsWith('Basic ')) return null
  try {
    const decoded = atob(header.slice(6))
    const split = decoded.indexOf(':')
    if (split < 0) return null
    return { username: decoded.slice(0, split), password: decoded.slice(split + 1) }
  } catch {
    return null
  }
}

function kitSubdomain(host: string | null) {
  const hostname = host?.split(':')[0].toLowerCase() ?? ''
  const suffix = `.${ROOT_DOMAIN}`
  if (!hostname.endsWith(suffix)) return null
  const sub = hostname.slice(0, -suffix.length)
  return KIT_SUBDOMAINS.includes(sub) ? sub : null
}


function isPlumbingPath(pathname: string) {
  return pathname === '/plumbing' || pathname.startsWith('/plumbing/')
}

function isInDevelopmentKitPath(pathname: string) {
  // Kit icons live in /public/kits/*.png and must stay public for the homepage.
  return pathname.startsWith('/kits/') && !pathname.slice('/kits/'.length).includes('.')
}

function hiddenKitResponse() {
  return new NextResponse('Not found', {
    status: 404,
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
  })
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/beta' || pathname.startsWith('/beta/')) return betaGate(request)

  if (isPlumbingPath(pathname) && !plumbingKitLive) return hiddenKitResponse()
  if (isInDevelopmentKitPath(pathname) && !inDevelopmentKitsVisible) return hiddenKitResponse()

  const kit = kitSubdomain(request.headers.get('host'))
  if (kit && kit !== ELECTRICAL_KIT.slug) {
    const visible = kit === 'plumbing' ? plumbingKitLive : inDevelopmentKitsVisible
    if (!visible) return NextResponse.redirect(`https://${ROOT_DOMAIN}/`, 307)
    if (pathname === '/') {
      const target = kit === 'plumbing' ? '/plumbing' : `/kits/${kit}`
      return NextResponse.rewrite(new URL(target, request.url))
    }
  }
  return NextResponse.next()
}

function betaGate(request: NextRequest) {
  const expectedUser = process.env.BETA_USERNAME
  const expectedPassword = process.env.BETA_PASSWORD

  if (!expectedUser || !expectedPassword) {
    return new NextResponse('Beta access is not configured.', { status: 503 })
  }

  const credentials = readCredentials(request.headers.get('authorization'))
  const userOk = safeEqual(credentials?.username ?? '', expectedUser)
  const passwordOk = safeEqual(credentials?.password ?? '', expectedPassword)

  if (credentials && userOk && passwordOk) {
    const response = NextResponse.next()
    response.headers.set('Cache-Control', 'private, no-store')
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  return new NextResponse('Sign in with the tester username and password.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Electrical Kit beta", charset="UTF-8"',
      'Cache-Control': 'no-store',
    },
  })
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|txt|xml|json|webmanifest)$).*)',
  ],
}
