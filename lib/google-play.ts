import { createSign } from 'node:crypto'

type ServiceAccount = { client_email: string; private_key: string }
type PlayConfig = { account: ServiceAccount; productId: string; packageName: string }

export type PlayVerification = 'owned' | 'not-owned' | 'unavailable'

const ANDROID_PUBLISHER_SCOPE = 'https://www.googleapis.com/auth/androidpublisher'
const TOKEN_URL = 'https://oauth2.googleapis.com/token'

export function googlePlayProductId(): string | null {
  return process.env.GOOGLE_PLAY_PRODUCT_ID?.trim() || null
}

function readConfig(): PlayConfig | null {
  const raw = process.env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON
  const productId = googlePlayProductId()
  const packageName = process.env.ANDROID_PACKAGE_NAME?.trim()
  if (!raw || !productId || !packageName) return null
  try {
    const account = JSON.parse(raw) as Partial<ServiceAccount>
    if (typeof account.client_email !== 'string' || typeof account.private_key !== 'string') return null
    return { account: account as ServiceAccount, productId, packageName }
  } catch {
    return null
  }
}

export function isGooglePlayConfigured() {
  return readConfig() !== null
}

function base64url(value: string) {
  return Buffer.from(value).toString('base64url')
}

async function getAccessToken(account: ServiceAccount): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = base64url(
    JSON.stringify({ iss: account.client_email, scope: ANDROID_PUBLISHER_SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }),
  )
  const unsigned = `${header}.${claims}`
  const signature = createSign('RSA-SHA256').update(unsigned).sign(account.private_key, 'base64url')

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
    cache: 'no-store',
  })
  if (!response.ok) throw new Error(`Google token request failed with ${response.status}`)
  const data = (await response.json()) as { access_token?: unknown }
  if (typeof data.access_token !== 'string') throw new Error('Google token response had no access token')
  return data.access_token
}

type ProductPurchase = { purchaseState?: number; acknowledgementState?: number; productId?: string }

// Asks Google Play whether this purchase token is a completed, unrefunded purchase of the
// full-kit product for this app, and acknowledges it so Google does not auto-refund it.
export async function verifyGooglePlayPurchase(purchaseToken: string): Promise<PlayVerification> {
  const config = readConfig()
  if (!config) return 'unavailable'

  try {
    const accessToken = await getAccessToken(config.account)
    const url = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodeURIComponent(
      config.packageName,
    )}/purchases/products/${encodeURIComponent(config.productId)}/tokens/${encodeURIComponent(purchaseToken)}`
    const authorization = { authorization: `Bearer ${accessToken}` }

    const response = await fetch(url, { headers: authorization, cache: 'no-store' })
    if (response.status === 400 || response.status === 404 || response.status === 410) return 'not-owned'
    if (!response.ok) return 'unavailable'

    const purchase = (await response.json()) as ProductPurchase
    if (purchase.purchaseState !== 0) return 'not-owned'
    if (purchase.productId && purchase.productId !== config.productId) return 'not-owned'

    if (purchase.acknowledgementState === 0) {
      const ack = await fetch(`${url}:acknowledge`, {
        method: 'POST',
        headers: { ...authorization, 'content-type': 'application/json' },
        body: '{}',
        cache: 'no-store',
      })
      if (!ack.ok) return 'unavailable'
    }
    return 'owned'
  } catch {
    return 'unavailable'
  }
}
