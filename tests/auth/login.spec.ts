import { test, expect } from "../../fixtures/test-fixtures";
import { adminPassword, adminUsername } from "../../constants/credentials";

test("verify login", async ({ loginPage, page }) => {
  await test.step("Open admin login", async () => {
    await loginPage.gotoLoginPage();
  });

  await test.step("Sign in with admin credentials", async () => {
    await loginPage.loginAs(adminUsername(), adminPassword());
  });

  await test.step("Lands on admin dashboard", async () => {
    await expect(page).toHaveURL(/\/admin\/?/);
  });
});
