import { test, expect } from '@playwright/test'
import { HomePage } from './pages/home.page'

test.describe('Home Page', () => {
  test('shows hero title and subtitle', async ({ page }) => {
    const home = new HomePage(page)
    await home.goto()
    await expect(home.heroTitle).toBeVisible()
    await expect(home.heroTitle).toHaveText('Nuxt 4 + Playwright Starter')
    await expect(home.heroSubtitle).toBeVisible()
  })

  test('navigates to about page', async ({ page }) => {
    const home = new HomePage(page)
    await home.goto()
    await home.clickAbout()
    await expect(page).toHaveURL('/about')
  })
})