import { test, expect } from "@playwright/test";
import { LoginPage } from "../pageObjects/LoginPage";
import { generateTestUser } from "../helpers/testData";
import { DEFAULT_USER } from "../data/test-user";

test.describe("Вхід у Tasteorama (Page Object)", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test("успішний вхід переводить на головну сторінку", async ({ page }) => {
    await Promise.all([
      page.waitForResponse((res) => res.url().includes("/auth/login")),
      loginPage.login(DEFAULT_USER.email, DEFAULT_USER.password),
    ]);
    await expect(page).toHaveURL("/");
  });

  test("неправильний пароль показує помилку і не переводить на головну", async ({
    page,
  }) => {
    await loginPage.login(DEFAULT_USER.email, "wrong-password");
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL("/auth/login");
  });
});

test.describe("Перевірка хелпера generateTestUser", () => {
  test("повертає обʼєкт з очікуваною формою", () => {
    const testUser = generateTestUser();
    expect(Object.keys(testUser)).toContain("username");
    expect(Object.keys(testUser)).toContain("email");
    expect(Object.keys(testUser)).toContain("password");
    expect(typeof testUser.email).toBe("string");
  });

  test("копія через spread рівна оригіналу за вмістом, хоч це інший обʼєкт", () => {
    const testUser = generateTestUser();
    const copy = { ...testUser };
    expect(copy).toEqual(testUser);
    expect(copy === testUser).toBe(false);
  });

  test("spread дає варіацію без зміни оригіналу", () => {
    const testUser = generateTestUser();
    const variation = { ...testUser, password: "" };
    expect(variation.password).toBe("");
    expect(testUser.password).toBe("Test1234!");
  });

  test("підставляє власні prefix і domain", () => {
    const testUser = generateTestUser({ prefix: "qa", domain: "example.com" });
    expect(testUser.username).toMatch(/^qa_\d+$/);
    expect(testUser.email).toBe(`${testUser.username}@example.com`);
  });
});

test.describe("Вхід неіснуючого користувача", () => {
  test("згенерований хелпером користувач бачить помилку входу", async ({
    page,
  }) => {
    const loginPage = new LoginPage(page);
    const unknownUser = generateTestUser();

    await loginPage.open();
    await loginPage.login(unknownUser.email, unknownUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL("/auth/login");
  });
});
