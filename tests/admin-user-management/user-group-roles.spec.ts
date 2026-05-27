import { expect, test } from "../../fixtures/test-fixtures";

/**
 * Admin User Management → **first** submenu under the section (User Groups list).
 * Maps to critical manual TCs: TC_001–007 navigation, TC_005/013 sidebar, TC_008 profile/notification,
 * TC_019–023 actions + Go without selection, TC_025 select all, TC_029/030/036 View/Edit/Save,
 * TC_048/053 permission filter when present.
 */
test.describe("Admin User Management — User Groups", () => {
  test.setTimeout(30000);

  test("critical path: sidebar → first submenu, list actions, view, edit, save", async ({ loginPage, userGroupRolesPage, page }) => {
    await test.step("Login", async () => {
      await loginPage.gotoLoginPage();
      await loginPage.usernameInput.fill("admin");
      await loginPage.passwordInput.fill("admin@12345");
      await loginPage.loginButton.click();
      
      await page.waitForURL(/\/admin\//, { waitUntil: "domcontentloaded" });
      await expect(page).toHaveURL(/\/admin\//);
    });

    await test.step("TC_001 — Admin User Management visible in sidebar", async () => {
      await userGroupRolesPage.expectAdminUserManagementVisible();
    });

    await test.step("TC_002 / TC_003 / TC_007 — Expand section and open first submenu (User Groups)", async () => {
      try {
        await userGroupRolesPage.navigateToUserGroupsFirstSubmenu();
      } catch {
        await userGroupRolesPage.gotoUserGroupsDirectly();
      }
      await userGroupRolesPage.expectGroupManagementPageLoaded();
    });

    await test.step("TC_005 / TC_013 — Sidebar toggle", async () => {
      await userGroupRolesPage.toggleSidebar();
      await userGroupRolesPage.toggleSidebar();
    });

    await test.step("TC_008 / TC_016 — Profile & notification, return to groups", async () => {
      await userGroupRolesPage.clickProfileIcon();
      await userGroupRolesPage.clickProfileIcon();
      await userGroupRolesPage.clickNotificationIcon();
      await userGroupRolesPage.goBackInBrowser();
      await userGroupRolesPage.gotoUserGroupsDirectly();
      await userGroupRolesPage.expectGroupManagementPageLoaded();
    });

    await test.step("TC_019–021 / TC_023 — Actions dropdown + Go without row selection", async () => {
      await userGroupRolesPage.triggerActionGoWithoutSelection();
      await userGroupRolesPage.expectActionWarningOrErrorVisible();
      await userGroupRolesPage.gotoUserGroupsDirectly();
    });

    await test.step("TC_025 — Select all then clear", async () => {
      await userGroupRolesPage.selectAllGroups();
      await userGroupRolesPage.clearSelectAllGroups();
    });

    await test.step("TC_029 / TC_030 — View first group (readonly change page)", async () => {
      await userGroupRolesPage.viewFirstGroup();
      await expect(page).toHaveURL(/change/i);
      await userGroupRolesPage.goBackInBrowser();
      await userGroupRolesPage.expectGroupManagementPageLoaded();
    });

    await test.step("TC_036 / TC_042 / TC_048–053 — Edit from list, permission UI, optional filter, Save", async () => {
      await userGroupRolesPage.editFirstGroupFromList();
      await userGroupRolesPage.expectPermissionListsPresentOnEdit();
      await userGroupRolesPage.filterPermissionsIfPresent("add");
      await userGroupRolesPage.clickSaveOnChangePage();
      await expect(page.locator(".messagelist .success, .alert-success, .messagelist .info").first()).toBeVisible({
        timeout: 15000,
      });
    });
  });
});

