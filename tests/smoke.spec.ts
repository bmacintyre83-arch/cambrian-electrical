import { expect, test } from '@playwright/test'

test('home page shows the hero', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1, name: /Offline toolkits for the trades/i })).toBeVisible()
  await expect(page.getByRole('list', { name: 'What every kit includes' })).toBeVisible()
})

test('electrical toolkit opens the first tool', async ({ page }) => {
  await page.goto('/app')
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Previous and next tool' })).toBeVisible()
})

test('plumbing kit opens the first tool', async ({ page }) => {
  const response = await page.goto('/plumbing')
  test.skip(response?.status() === 404, 'Plumbing Kit is hidden on this deployment (PLUMBING_KIT_LIVE is not set)')
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('trade kit page renders the carpentry kit', async ({ page }) => {
  const response = await page.goto('/kits/carpentry')
  test.skip(response?.status() === 404, 'Carpentry Kit is still in development and hidden on deployments')
  await expect(page).toHaveTitle(/Carpentry Kit/)
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

for (const { path, title } of [
  { path: '/support', title: 'Support' },
  { path: '/privacy', title: 'Privacy Policy' },
  { path: '/terms', title: 'Terms of Use' },
]) {
  test(`legal page ${path} renders`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
  })
}

test('beta gate rejects requests without credentials', async ({ request }) => {
  const response = await request.get('/beta')
  test.skip(response.status() === 503, 'Beta access is not configured on this deployment')
  expect(response.status()).toBe(401)
  expect(response.headers()['www-authenticate']).toContain('Basic')
})

test('beta gate lets testers in', async ({ browser }) => {
  const username = process.env.BETA_USERNAME
  const password = process.env.BETA_PASSWORD
  test.skip(!username || !password, 'BETA_USERNAME and BETA_PASSWORD are not set')

  const context = await browser.newContext({ httpCredentials: { username: username!, password: password! } })
  const page = await context.newPage()
  await page.goto('/beta')
  await expect(page.getByRole('heading', { level: 1, name: 'Join the beta' })).toBeVisible()
  await context.close()
})
