import { test, expect } from '@playwright/test'

test.describe('API', () => {
  test('GET /api/hello returns message', async ({ request }) => {
    const res = await request.get('/api/hello')
    expect(res.status()).toBe(200)

    const body = await res.json()
    expect(body).toHaveProperty('message')
    expect(body.message).toBe('Hello from Nuxt 4!')
  })
})