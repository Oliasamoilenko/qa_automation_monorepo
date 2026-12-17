import { test, expect } from '@playwright/test';

test.describe('Вхід у Tasteorama', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
  });

  test('успішний вхід переводить на головну сторінку', async ({ page }) => {
    const emailField = page.locator('#email');
    const passwordField = page.locator('#password');
    const submitButton = page.locator('button[type="submit"]');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill(process.env.TEST_PASSWORD);
    await submitButton.click();

    await expect(page).toHaveURL('/');
  });

test('неправильний пароль показує помилку і не переводить на головну', async ({ page }) => {
    const emailField = page.locator('#email');
    const passwordField = page.locator('#password');
    const submitButton = page.locator('button[type="submit"]');
    const errorToast = page.locator('.Toastify__toast--error');

    await emailField.fill(process.env.TEST_EMAIL);
    await passwordField.fill('WrongPassword123');
    await submitButton.click();

    // toHaveText: текст помилки статичний і не містить змінних частин, тому точний збіг
    await expect(errorToast).toHaveText('UnauthorizedError');
    await expect(page).toHaveURL('/auth/login');
  });
});
test.describe('Список рецептів', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('перша картка списку рецептів видима', async ({ page }) => {
    const recipeCards = page.locator('article');

    // список не порожній: один асерт на кількість, без циклу
    await expect(recipeCards).not.toHaveCount(0);

    // вибір за позицією законний: вимога саме про першу картку, порядок тут і є предметом перевірки
    await expect(recipeCards.first()).toBeVisible();
  });

  test('перехід на наступну сторінку активує стрілку «попередня сторінка»', async ({ page }) => {
    // локатори: стрілки пагінації за aria-label (data-testid немає, класи згенеровані)
    const previousPageButton = page.locator('button[aria-label="previous page"]');
    const nextPageButton = page.locator('button[aria-label="next page"]');

    await expect(previousPageButton).toBeDisabled();

    await nextPageButton.click();

    await expect(previousPageButton).toBeEnabled();
  });
});