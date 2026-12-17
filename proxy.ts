import { NextResponse, type NextRequest } from 'next/server'
import { ELECTRICAL_KIT, KIT_SUBDOMAINS, ROOT_DOMAIN } from '@/lib/kits'
import { KIT_PREVIEW_HEADER, inDevelopmentKitsVisible, kitPagePublic, plumbingKitLive } from '@/lib/kit-access'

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


const TOOLKIT_PATH = '/toolkit'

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

// The apex homepage is the STUDBUD Apps brand site; each kit subdomain opens its own kit.
function kitHome(kit: string) {
  if (kit === ELECTRICAL_KIT.slug) return '/electrical'
  return kit === 'plumbing' ? '/plumbing' : `/kits/${kit}`
}

function markPrivate(response: NextResponse) {
  response.headers.set('Cache-Control', 'private, no-store')
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === '/beta' || pathname.startsWith('/beta/')) return betaGate(request)

  const requestHeaders = new Headers(request.headers)
  requestHeaders.delete(KIT_PREVIEW_HEADER)

  const kit = kitSubdomain(request.headers.get('host'))
  const isOtherKit = Boolean(kit && kit !== ELECTRICAL_KIT.slug)
  const kitReleased = kit === 'plumbing' ? plumbingKitLive : inDevelopmentKitsVisible

  // Unreleased kits show their public landing page on their own subdomain. The
  // toolkit itself stays behind the beta login at /toolkit.
  if (kit && isOtherKit && !kitReleased) {
    if (pathname === '/') {
      return NextResponse.rewrite(new URL(`/trades/${kit}`, request.url), { request: { headers: requestHeaders } })
    }
    const isToolkitPath = pathname === TOOLKIT_PATH || isPlumbingPath(pathname) || isInDevelopmentKitPath(pathname)
    if (isToolkitPath) {
      const access = checkBetaAccess(request)
      if (access !== 'granted') return betaChallenge(access)
      requestHeaders.set(KIT_PREVIEW_HEADER, '1')
      const response =
        pathname === TOOLKIT_PATH
          ? NextResponse.rewrite(new URL(kitHome(kit), request.url), { request: { headers: requestHeaders } })
          : NextResponse.next({ request: { headers: requestHeaders } })
      return markPrivate(response)
    }
  }

  if (isPlumbingPath(pathname) && !plumbingKitLive) return hiddenKitResponse()
  if (isInDevelopmentKitPath(pathname) && !inDevelopmentKitsVisible) return hiddenKitResponse()
  if (pathname.startsWith('/trades/')) {
    const slug = pathname.slice('/trades/'.length).split('/')[0]
    if (!kitPagePublic(slug)) return hiddenKitResponse()
  }

  if (kit && pathname === '/') {
    return NextResponse.rewrite(new URL(kitHome(kit), request.url), { request: { headers: requestHeaders } })
  }
  return NextResponse.next({ request: { headers: requestHeaders } })
}

function checkBetaAccess(request: NextRequest) {
  const expectedUser = process.env.BETA_USERNAME
  const expectedPassword = process.env.BETA_PASSWORD
  if (!expectedUser || !expectedPassword) return 'unconfigured' as const

  const credentials = readCredentials(request.headers.get('authorization'))
  const userOk = safeEqual(credentials?.username ?? '', expectedUser)
  const passwordOk = safeEqual(credentials?.password ?? '', expectedPassword)
  return credentials && userOk && passwordOk ? ('granted' as const) : ('denied' as const)
}

function betaGate(request: NextRequest) {
  const access = checkBetaAccess(request)
  if (access === 'granted') return markPrivate(NextResponse.next())
  return betaChallenge(access)
}

function betaChallenge(access: 'unconfigured' | 'denied') {
  if (access === 'unconfigured') {
    return new NextResponse('Beta access is not configured.', { status: 503 })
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
