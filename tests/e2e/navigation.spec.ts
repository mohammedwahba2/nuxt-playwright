import { test, expect } from '@playwright/test'

test.describe('Navigation', () => {
  test('header visible on all pages', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('header')).toBeVisible()
    await page.goto('/about')
    await expect(page.getByTestId('header')).toBeVisible()
  })

  test('footer visible on all pages', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('footer')).toBeVisible()
    await page.goto('/about')
    await expect(page.getByTestId('footer')).toBeVisible()
  })

  test('404 returns correct status', async ({ page }) => {
    const res = await page.goto('/non-existent')
    expect(res?.status()).toBe(404)
  })
})