import { test, expect } from "../../fixtures/test-fixtures";
import { adminPassword, adminUsername } from "../../constants/credentials";

test("verify logout", async ({ loginPage, logoutPage, page }) => {
  await test.step("Login", async () => {
    await loginPage.gotoLoginPage();
    await loginPage.loginAs(adminUsername(), adminPassword());
    await expect(page).toHaveURL(/\/admin\/?/);
  });

  await test.step("Logout", async () => {
    await logoutPage.logoutViaUi();
    await expect(page).toHaveURL(/\/admin\/(login|logout)\//);
  });
});

