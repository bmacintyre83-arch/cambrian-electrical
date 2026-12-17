import { NextResponse, type NextRequest } from 'next/server'
import { createEntitlement, ENTITLEMENT_COOKIE, ENTITLEMENT_MAX_AGE, hashPurchaseToken } from '@/lib/entitlement'
import { verifyGooglePlayPurchase } from '@/lib/google-play'

const PURCHASE_TOKEN = /^[A-Za-z0-9._-]{1,4096}$/

function reply(status: 'full' | 'preview' | 'unavailable', httpStatus: number) {
  return NextResponse.json({ status }, { status: httpStatus, headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (origin && origin !== request.nextUrl.origin) return reply('preview', 403)

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return reply('preview', 400)
  }
  const purchaseToken = (body as { purchaseToken?: unknown } | null)?.purchaseToken
  if (typeof purchaseToken !== 'string' || !PURCHASE_TOKEN.test(purchaseToken)) return reply('preview', 400)

  const result = await verifyGooglePlayPurchase(purchaseToken)
  if (result === 'unavailable') return reply('unavailable', 503)
  if (result === 'not-owned') {
    const response = reply('preview', 403)
    response.cookies.delete(ENTITLEMENT_COOKIE)
    return response
  }

  const entitlement = createEntitlement(hashPurchaseToken(purchaseToken))
  if (!entitlement) return reply('unavailable', 503)

  const response = reply('full', 200)
  response.cookies.set(ENTITLEMENT_COOKIE, entitlement, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: ENTITLEMENT_MAX_AGE,
  })
  return response
}
