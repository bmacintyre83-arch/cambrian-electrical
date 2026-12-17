const CACHE = 'plumb-kit-v1'
const SCOPE_PATH = new URL(self.registration.scope).pathname.replace(/\/$/, '') || '/'
const PAGES = [...new Set([SCOPE_PATH, '/plumbing', '/plumbing/app', '/privacy', '/terms', '/support'])]
const PRECACHE = [
  ...PAGES,
  '/plumbing/manifest.webmanifest',
  '/plumbing/icon-192.png',
  '/plumbing/icon-512.png',
  '/plumbing/icon-maskable-512.png',
  '/plumbing/apple-icon.png',
  '/kits/plumbing-kit.png',
]
const STATIC_ASSET = /^\/_next\/static\/|\.(png|svg|jpg|jpeg|webp|ico|woff2?|css|js)$/

const isCacheableAsset = (url) => url.origin === self.location.origin && STATIC_ASSET.test(url.pathname)

async function cacheIfMissing(cache, href) {
  if (await cache.match(href)) return
  try {
    const response = await fetch(href, { credentials: 'same-origin' })
    if (response.ok && !response.redirected) await cache.put(href, response)
  } catch {}
}

// Cache every JS/CSS chunk and font the kit page lists so it works offline from the first launch.
async function precacheAppShell(cache) {
  const assetUrls = new Set()
  for (const page of PAGES) {
    const response = await cache.match(page)
    if (!response) continue
    const html = await response.text()
    for (const match of html.matchAll(/\/_next\/static\/[^"'\s\\)<>]+/g)) assetUrls.add(match[0].replace(/&amp;/g, '&'))
  }
  await Promise.all([...assetUrls].map((href) => cacheIfMissing(cache, href)))

  for (const href of [...assetUrls].filter((h) => h.split('?')[0].endsWith('.css'))) {
    const response = await cache.match(href)
    if (!response) continue
    const css = await response.text()
    const base = new URL(href, self.location.origin)
    const fonts = [...css.matchAll(/url\((['"]?)([^'")]+\.woff2?)\1\)/g)]
      .map((m) => new URL(m[2], base))
      .filter((url) => url.origin === self.location.origin)
      .map((url) => url.pathname)
    await Promise.all(fonts.map((font) => cacheIfMissing(cache, font)))
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await Promise.all(PRECACHE.map((href) => cacheIfMissing(cache, href)))
      await precacheAppShell(cache).catch(() => {})
    }),
  )
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('plumb-kit-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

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

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Pages: network first so updates show up, cached copy when offline (e.g. in a crawlspace).
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok && !response.redirected) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(url.pathname, copy))
          }
          return response
        })
        .catch(async () => (await caches.match(url.pathname)) ?? (await caches.match(SCOPE_PATH)) ?? Response.error()),
    )
    return
  }

  if (isCacheableAsset(url)) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ??
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone()
              caches.open(CACHE).then((cache) => cache.put(request, copy))
            }
            return response
          }),
      ),
    )
  }
})
