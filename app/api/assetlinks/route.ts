// Served at /.well-known/assetlinks.json (see next.config.mjs rewrites).
// Google Play's Trusted Web Activity checks this file to prove the Android app and
// this website belong to the same owner, which hides the browser address bar.
import { getAndroidPackageName } from '@/lib/store-links'
import { getPlumbingAndroidPackage, isPlumbingHost } from '@/lib/plumbing/app'

export const dynamic = 'force-dynamic'

// Public SHA-256 fingerprints from Play Console > App signing (current app signing
// key, previous app signing key, upload key, and the internal test certificate).
// Valid values in ANDROID_SHA256_CERT_FINGERPRINTS are added to these.
const PLAY_SIGNING_FINGERPRINTS = [
  '1A:74:63:71:9C:3A:4F:6A:F8:85:43:5E:56:3E:3E:F8:B6:ED:3B:EC:9C:F3:85:60:31:D5:AB:B4:46:F8:C4:3E',
  '1A:B1:2B:5D:3F:8B:3D:DF:00:9F:57:CF:F2:E8:83:EF:05:03:6D:F1:E6:3F:22:27:93:6C:1B:78:C5:79:99:D5',
  'FE:4D:BA:A3:7E:69:9E:EB:18:8B:CB:EC:B8:71:2D:CA:AA:D3:6B:DB:AA:1F:FC:BC:69:0C:BB:8F:D9:39:A2:89',
  'DD:86:5D:91:C3:37:EF:3A:47:6E:2D:42:2B:92:32:74:65:8D:48:FC:3B:F5:5A:F0:F0:FC:57:E1:78:0F:45:06',
  '4A:18:83:A7:20:7C:6E:C7:9A:55:A9:53:64:23:B3:C4:A1:7E:A6:AB:35:FE:75:5F:0D:6D:E4:96:F3:88:79:ED',
  'BB:73:9D:29:A2:7C:E3:9D:5E:FA:3F:68:51:9D:07:3E:FB:1B:D0:50:19:9A:D1:4E:0C:C0:8F:A5:E2:61:F0:D9',
]

const FINGERPRINT_PATTERN = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/

const parseFingerprints = (value?: string) =>
  (value ?? '').split(',').map((entry) => entry.trim().toUpperCase())

export function GET(request: Request) {
  // plumbing.studbudapps.com is a separate Play app with its own package and signing key,
  // so it must never vouch for the Electrical Kit package (or the other way round).
  const plumbing = isPlumbingHost(request.headers.get('host'))
  const packageName = plumbing ? getPlumbingAndroidPackage() : getAndroidPackageName()
  const candidates = plumbing
    ? parseFingerprints(process.env.PLUMBING_ANDROID_SHA256_CERT_FINGERPRINTS)
    : [...PLAY_SIGNING_FINGERPRINTS, ...parseFingerprints(process.env.ANDROID_SHA256_CERT_FINGERPRINTS)]
  const fingerprints = [...new Set(candidates)].filter((value) => FINGERPRINT_PATTERN.test(value))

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
