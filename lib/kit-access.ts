// Kits other than Electrical are still being designed. They only open on the
// local development server; every deployment (production and previews) hides them.
export const inDevelopmentKitsVisible = process.env.NODE_ENV === 'development'

// Plumbing Kit goes live on deployments once PLUMBING_KIT_LIVE=true is set in the
// project's environment variables. Google Play and the Microsoft Store both need the
// live https://plumbing.studbudapps.com URL to package the app.
export const KIT_PREVIEW_HEADER = 'x-studbud-kit-preview'

export const plumbingKitLive =
  inDevelopmentKitsVisible || process.env.PLUMBING_KIT_LIVE?.trim().toLowerCase() === 'true'

// Every kit landing page is public. Only Electrical has a live store listing; the
// other kit pages show both store badges as "Coming soon". The Plumbing toolkit
// itself at /plumbing stays gated by plumbingKitLive.
export function kitPagePublic(_slug: string) {
  return true
}
