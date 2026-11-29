const CACHE = 'elec-kit-v5'
const PAGES = ['/app', '/', '/privacy', '/terms', '/support']
const PRECACHE = [...PAGES, '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/app-icon.png', '/apple-icon.png']
const STATIC_ASSET = /^\/_next\/static\/|\.(png|svg|jpg|jpeg|webp|ico|woff2?|css|js)$/

const isCacheableAsset = (url) => url.origin === self.location.origin && STATIC_ASSET.test(url.pathname)

async function cacheIfMissing(cache, href) {
  if (await cache.match(href)) return
  try {
    const response = await fetch(href, { credentials: 'same-origin' })
    if (response.ok && !response.redirected) await cache.put(href, response)
  } catch {}
}

// The HTML lists every JS and CSS chunk the calculators, quiz and schematic tools need, and the CSS
// lists the self-hosted fonts. Caching them now means the app works offline from the very first
// launch, even if Safari loaded those files before this worker was in control.
async function precacheAppShell(cache) {
  const assetUrls = new Set()
  for (const page of PAGES) {
    const response = await cache.match(page)
    if (!response) continue
    const html = await response.text()
    for (const match of html.matchAll(/\/_next\/static\/[^"'\s\\)<>]+/g)) assetUrls.add(match[0].replace(/&amp;/g, '&'))
  }
  await Promise.all([...assetUrls].map((href) => cacheIfMissing(cache, href)))

  const cssUrls = [...assetUrls].filter((href) => href.split('?')[0].endsWith('.css'))
  for (const href of cssUrls) {
    const response = await cache.match(href)
    if (!response) continue
    const css = await response.text()
    const base = new URL(href, self.location.origin)
    const fontUrls = [...css.matchAll(/url\((['"]?)([^'")]+\.woff2?)\1\)/g)]
      .map((m) => new URL(m[2], base))
      .filter((url) => url.origin === self.location.origin)
      .map((url) => url.pathname)
    await Promise.all(fontUrls.map((font) => cacheIfMissing(cache, font)))
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await cache.addAll(PRECACHE)
      await precacheAppShell(cache).catch(() => {})
    }),
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

// The page sends the files it already loaded so they are cached too.
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'CACHE_URLS' || !Array.isArray(event.data.urls)) return
  const hrefs = event.data.urls
    .map((href) => {
      try {
        return new URL(href, self.location.origin)
      } catch {
        return null
      }
    })
    .filter((url) => url && isCacheableAsset(url))
    .map((url) => url.pathname + url.search)
  event.waitUntil(caches.open(CACHE).then((cache) => Promise.all(hrefs.map((href) => cacheIfMissing(cache, href)))))
})

const SYNC_TAG = 'refresh-content'

async function refreshOfflineCopy() {
  const cache = await caches.open(CACHE)
  await Promise.all(
    PAGES.map(async (page) => {
      try {
        const response = await fetch(page, { cache: 'no-store', credentials: 'same-origin' })
        if (response.ok && !response.redirected) await cache.put(page, response)
      } catch {}
    }),
  )
  await precacheAppShell(cache).catch(() => {})
}

// Runs when connectivity returns after the app asked for a refresh while offline.
self.addEventListener('sync', (event) => {
  if (event.tag === SYNC_TAG) event.waitUntil(refreshOfflineCopy())
})

// Keeps the offline copy current in the background on browsers that allow it (installed Edge/Chrome).
self.addEventListener('periodicsync', (event) => {
  if (event.tag === SYNC_TAG) event.waitUntil(refreshOfflineCopy())
})

self.addEventListener('push', (event) => {
  let data = {}
  try {
    data = event.data ? event.data.json() : {}
  } catch {
    data = { body: event.data?.text() }
  }
  event.waitUntil(
    self.registration.showNotification(data.title || 'Electrical Kit', {
      body: data.body || 'New content is available.',
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      data: { url: data.url || '/app' },
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const target = new URL(event.notification.data?.url || '/app', self.location.origin).href
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
      const open = windows.find((client) => client.url.startsWith(self.location.origin))
      if (open) return open.focus().then((client) => client.navigate(target))
      return self.clients.openWindow(target)
    }),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Pages: network first so updates show up, cached copy when offline (e.g. on a job site).
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Safari refuses redirected responses served from a service worker, so never cache them.
          if (response.ok && !response.redirected) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(url.pathname, copy))
          }
          return response
        })
        .catch(async () => (await caches.match(url.pathname)) || (await caches.match('/app'))),
    )
    return
  }

  // Hashed build assets, fonts and images: cache first.
  if (isCacheableAsset(url)) {
    event.respondWith(
      caches.match(request).then(
        (hit) =>
          hit ||
          caches.match(request, { ignoreSearch: true }).then(
            (looseHit) =>
              looseHit ||
              fetch(request).then((response) => {
                if (response.ok && !response.redirected) {
                  const copy = response.clone()
                  caches.open(CACHE).then((cache) => cache.put(request, copy))
                }
                return response
              }),
          ),
      ),
    )
  }
})
