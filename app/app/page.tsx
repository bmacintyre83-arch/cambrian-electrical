import { AppShell } from '@/components/toolkit/app-shell'
import { TrialGuard, type TrialStoreLink } from '@/components/toolkit/trial-guard'
import { getStoreLinks } from '@/lib/store-links'

export default function Page() {
  const storeLinks: TrialStoreLink[] = getStoreLinks().flatMap(({ id, store, href, badge }) =>
    href ? [{ id, store, href, badge }] : [],
  )

  return (
    <TrialGuard storeLinks={storeLinks} androidPackage={process.env.ANDROID_PACKAGE_NAME?.trim() || 'studbudapps.com'}>
      <AppShell />
    </TrialGuard>
  )
}
