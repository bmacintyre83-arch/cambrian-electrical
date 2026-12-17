import { cookies } from 'next/headers'
import { AppShell } from '@/components/toolkit/app-shell'
import { TrialGuard, type TrialStoreLink } from '@/components/toolkit/trial-guard'
import { ENTITLEMENT_COOKIE, hasValidEntitlement } from '@/lib/entitlement'
import { googlePlayProductId, isGooglePlayConfigured } from '@/lib/google-play'
import { getStoreLinks } from '@/lib/store-links'

export default async function Page() {
  const storeLinks: TrialStoreLink[] = getStoreLinks().flatMap(({ id, store, href, badge }) =>
    href ? [{ id, store, href, badge }] : [],
  )
  const entitled = hasValidEntitlement((await cookies()).get(ENTITLEMENT_COOKIE)?.value)

  return (
    <TrialGuard
      storeLinks={storeLinks}
      entitled={entitled}
      playProductId={isGooglePlayConfigured() ? googlePlayProductId() : null}
    >
      <AppShell />
    </TrialGuard>
  )
}
