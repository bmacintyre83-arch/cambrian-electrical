import { expect, test } from '@playwright/test'
import { AGREEMENT_VERSION } from '../lib/legal'

const toolIds = [
  'ohms', 'math', 'resistor', 'networks', 'ac', 'residential', 'conduit', 'cec',
  'nec', 'formulas', 'symbols', 'autocad', 'textbook', 'questions', 'habits', 'safety',
]

test.beforeEach(async ({ page }) => {
  await page.addInitScript((version) => {
    localStorage.setItem('studbud_terms_accepted', version)
  }, AGREEMENT_VERSION)
})

test('locked tools never mount their full implementation, even after DOM restrictions are removed', async ({ page }) => {
  for (const id of toolIds) {
    await page.goto(`/app#${id}`)
    const main = page.getByRole('main')
    await expect(main.locator('#unlock')).toBeVisible()

    // Reproduce the finding without altering the edition flag: remove the
    // presentation-only restrictions that previously hid a complete live tool.
    await main.evaluate((element) => {
      element.querySelectorAll('[inert], [aria-hidden="true"]').forEach((node) => {
        node.removeAttribute('inert')
        node.removeAttribute('aria-hidden')
      })
      element.querySelectorAll('.max-h-96, .overflow-hidden, .select-none').forEach((node) => {
        node.classList.remove('max-h-96', 'overflow-hidden', 'select-none')
      })
    })

    // Count DOM nodes, not visibility: no hidden calculator controls or paid
    // reference sections may remain behind the unlock card.
    await expect(main.locator('input, select, textarea, [role="radio"]')).toHaveCount(0)
    await expect(main.locator('h2')).toHaveCount(1)
    await expect(main.locator('h2')).toHaveText(/^Unlock /)
    await expect(main.locator('h3')).toHaveCount(0)
  }
})

test('the existing full edition still mounts a working calculator', async ({ page }) => {
  // This is the existing store-copy signal, not purchase verification.
  await page.addInitScript(() => localStorage.setItem('ekit_store_launch_v2', '1'))
  await page.goto('/app#math')
  await expect(page.locator('#unlock')).toHaveCount(0)
  const value = page.locator('#nc-value')
  await expect(value).toBeVisible()
  await value.fill('1000')
  const kiloRow = page.getByRole('table', { name: 'Value expressed with each metric prefix' })
    .getByRole('row').filter({ hasText: 'kilo' })
  await expect(kiloRow.getByRole('cell').last()).toHaveText('1 k')
  await value.fill('2000')
  await expect(kiloRow.getByRole('cell').last()).toHaveText('2 k')
})
