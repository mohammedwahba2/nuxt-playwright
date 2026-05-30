import { Page, Locator } from '@playwright/test'
import { BasePage } from '../support/base'

export class HomePage extends BasePage {
  readonly heroTitle: Locator
  readonly heroSubtitle: Locator
  readonly aboutLink: Locator

  constructor(page: Page) {
    super(page)
    this.heroTitle   = page.getByTestId('hero-title')
    this.heroSubtitle = page.getByTestId('hero-subtitle')
    this.aboutLink   = page.getByTestId('about-link')
  }

  async goto() { await super.goto('/') }
  async clickAbout() { await this.aboutLink.click() }
}