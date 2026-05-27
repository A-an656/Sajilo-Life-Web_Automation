import { test, expect } from "../../fixtures/test-fixtures";
import { adminPassword, adminUsername } from "../../constants/credentials";

test("verify dashboard functionality", async ({ loginPage, dashboardPage, page }) => {
  test.setTimeout(120_000);
  await loginPage.gotoLoginPage();
  await loginPage.loginAs(adminUsername(), adminPassword());

  await dashboardPage.sliderbar.click();
  await expect(dashboardPage.sliderbar).toBeVisible();
  await dashboardPage.sliderbar.click();

  await dashboardPage.profileicon.click();
  await expect(dashboardPage.profileicon).toBeVisible();
  await dashboardPage.profileicon.click();

  await dashboardPage.notificationIcon.click();
  await page.waitForLoadState("domcontentloaded");
  await page.goBack();
  await page.waitForLoadState("domcontentloaded");

  await dashboardPage.profileicon.click();
  await page.waitForLoadState("domcontentloaded");
  await page.goBack();
  await page.waitForLoadState("domcontentloaded");

  await dashboardPage.totalOrders.click();
  await page.waitForLoadState("domcontentloaded");
  await page.goBack();
  await page.waitForLoadState("domcontentloaded");

  await dashboardPage.totalOrders.click();
  await page.waitForLoadState("domcontentloaded");
  await page.goBack();
  await page.waitForLoadState("domcontentloaded");

  await dashboardPage.totalRevenue.click();
  await page.waitForLoadState("domcontentloaded");
  await page.goBack();
  await page.waitForLoadState("domcontentloaded");
});

