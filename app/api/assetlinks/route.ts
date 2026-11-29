// Served at /.well-known/assetlinks.json (see next.config.mjs rewrites).
// Google Play's Trusted Web Activity checks this file to prove the Android app and
// this website belong to the same owner, which hides the browser address bar.
export const dynamic = 'force-dynamic'

export function GET() {
  const packageName = process.env.ANDROID_PACKAGE_NAME?.trim()
  const fingerprints = (process.env.ANDROID_SHA256_CERT_FINGERPRINTS ?? '')
    .split(',')
    .map((value) => value.trim().toUpperCase())
    .filter((value) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(value))

  const statements =
    packageName && fingerprints.length > 0
      ? [
          {
            relation: ['delegate_permission/common.handle_all_urls'],
            target: {
              namespace: 'android_app',
              package_name: packageName,
              sha256_cert_fingerprints: fingerprints,
            },
          },
        ]
      : []

  return Response.json(statements, {
    headers: { 'Cache-Control': 'public, max-age=3600' },
  })
}
