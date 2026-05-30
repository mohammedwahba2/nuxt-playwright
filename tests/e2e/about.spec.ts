import { test, expect } from '@playwright/test'
import { AboutPage } from './pages/about.page'

test.describe('About Page', () => {
  test('shows about title', async ({ page }) => {
    const about = new AboutPage(page)
    await about.goto()
    await expect(about.aboutTitle).toBeVisible()
    await expect(about.aboutTitle).toHaveText('About')
  })

  test('navigates back to home', async ({ page }) => {
    const about = new AboutPage(page)
    await about.goto()
    await about.homeLink.click()
    await expect(page).toHaveURL('/')
  })
})