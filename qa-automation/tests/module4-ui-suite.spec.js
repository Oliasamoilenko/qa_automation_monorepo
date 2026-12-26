import { test, expect } from '@playwright/test';

test.describe('Список рецептів', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('на головній відображаються картки рецептів', async ({ page }) => {
    const recipeCards = page.locator('article');
    await expect(recipeCards).not.toHaveCount(0);
    await expect(recipeCards.first()).toBeVisible();
  });

  test('пагінація: кнопка "назад" стає активною після переходу на наступну сторінку', async ({ page }) => {
    const previousButton = page.getByRole('button', { name: 'previous page' });
    const nextButton = page.getByRole('button', { name: 'next page' });

    await expect(previousButton).toBeDisabled();
    await nextButton.click();
    await expect(previousButton).toBeEnabled();
  });
});