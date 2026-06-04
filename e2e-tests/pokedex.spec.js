const { test, describe, expect } = require('@playwright/test')

describe('Pokedex', () => {
  test('front page can be opened', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByText('ivysaur', { exact: true })).toBeVisible()
    await expect(page.getByText('Pokémon and Pokémon character names are trademarks of Nintendo.')).toBeVisible()
  })

  test('a pokemon page can be opened', async ({ page }) => {
    await page.goto('/')
    await page.getByText('ivysaur', { exact: true }).click()

    await expect(page.getByText('chlorophyll', { exact: true })).toBeVisible()
  })
})
