import { Page, Locator } from '@playwright/test'
import { BasePage } from '../support/base'

export class AboutPage extends BasePage {
  readonly aboutTitle: Locator
  readonly homeLink: Locator

  constructor(page: Page) {
    super(page)
    this.aboutTitle = page.getByTestId('about-title')
    this.homeLink   = page.getByTestId('home-link')
  }

  async goto() { await super.goto('/about') }
}