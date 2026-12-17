import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

export const ENTITLEMENT_COOKIE = 'ekit_entitlement'
// Short enough that a refunded purchase stops unlocking soon after the next online launch.
export const ENTITLEMENT_MAX_AGE = 60 * 60 * 24 * 7

type EntitlementPayload = { store: 'google-play'; token: string; exp: number }

function signingKey(): string | null {
  const secret = process.env.ENTITLEMENT_SECRET?.trim()
  return secret && secret.length >= 32 ? secret : null
}

function sign(payload: string, key: string) {
  return createHmac('sha256', key).update(payload).digest()
}

export function hashPurchaseToken(purchaseToken: string) {
  return createHash('sha256').update(purchaseToken).digest('hex')
}

export function createEntitlement(purchaseTokenHash: string): string | null {
  const key = signingKey()
  if (!key) return null
  const data: EntitlementPayload = {
    store: 'google-play',
    token: purchaseTokenHash,
    exp: Math.floor(Date.now() / 1000) + ENTITLEMENT_MAX_AGE,
  }
  const payload = Buffer.from(JSON.stringify(data)).toString('base64url')
  return `${payload}.${sign(payload, key).toString('base64url')}`
}

export function hasValidEntitlement(value: string | undefined): boolean {
  const key = signingKey()
  if (!key || !value) return false

  const parts = value.split('.')
  if (parts.length !== 2) return false
  const [payload, signature] = parts

  const expected = sign(payload, key)
  const given = Buffer.from(signature, 'base64url')
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return false

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as Partial<EntitlementPayload>
    return data.store === 'google-play' && typeof data.exp === 'number' && data.exp > Date.now() / 1000
  } catch {
    return false
  }
}
