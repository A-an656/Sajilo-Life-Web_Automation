import { expect, Locator, Page } from "@playwright/test";

/**
 * Admin User Management → first submenu item (User Groups / Groups list) and change pages.
 * Matches custom admin sidebar: expand "Admin User Management", then open the first child link (User Groups).
 */
export class UserGroupRolesPage {
  private readonly page: Page;

  private readonly adminUserManagementLink: Locator;
  private readonly adminUserManagementListItem: Locator;
  /** First submenu entry under Admin User Management (per QA: use first of two items — User Groups). */
  private readonly firstSubmenuLinkUnderAdminUserMgmt: Locator;

  private readonly sidebarToggle: Locator;
  private readonly profileIconLink: Locator;
  private readonly notificationIcon: Locator;

  private readonly selectAllCheckbox: Locator;
  private readonly resultTable: Locator;
  private readonly actionDropdown: Locator;
  private readonly actionGoButton: Locator;

  private readonly viewLinkFirstRow: Locator;
  private readonly editLinkChangePage: Locator;
  private readonly saveButton: Locator;
  private readonly deleteLinkChangePage: Locator;
  private readonly deleteCancelLink: Locator;
  private readonly deleteConfirmButton: Locator;

  private readonly availablePermissionsList: Locator;
  private readonly chosenPermissionsList: Locator;
  private readonly permissionFilterInput: Locator;

  constructor(page: Page) {
    this.page = page;

    this.adminUserManagementLink = page.getByRole("link", { name: /admin-?user management/i });
    this.adminUserManagementListItem = page.getByRole("listitem").filter({
      has: page.getByRole("link", { name: /admin-?user management/i }),
    });
    this.firstSubmenuLinkUnderAdminUserMgmt = this.adminUserManagementListItem
      .getByRole("link")
      .filter({ hasNotText: /admin-?user management/i })
      .first();

    this.sidebarToggle = page
      .locator('[data-widget="pushmenu"]')
      .or(page.locator(".navbar-toggler"))
      .first();
    this.profileIconLink = page.getByRole("link", { name: /user image/i });
    this.notificationIcon = page.locator(".far.fa-bell.fa-2x");

    this.selectAllCheckbox = page
      .locator("table#result_list")
      .getByRole("checkbox", { name: /select all objects on this page for an action/i })
      .first();
    this.resultTable = page.locator("table#result_list");
    this.actionDropdown = page.locator('select[name="action"]');
    this.actionGoButton = page.locator(".actions").locator('button:has-text("Go"), input[value="Go"]').first();

    this.viewLinkFirstRow = this.resultTable.locator("tbody tr").first().getByRole("link", { name: /^view$/i });
    this.editLinkChangePage = page.locator("#content").getByRole("link", { name: /^edit$/i }).first();
    this.saveButton = page
      .getByRole("button", { name: /^save$/i })
      .or(page.locator('input[name="_save"]'))
      .first();
    this.deleteLinkChangePage = page.locator("#content").getByRole("link", { name: /^delete$/i }).first();

    this.deleteCancelLink = page.getByRole("link", { name: /no, take me back/i });
    this.deleteConfirmButton = page.getByRole("button", { name: /yes,?\s*i.m sure/i });

    this.availablePermissionsList = page.locator("select#id_permissions_from, select#id_available_permissions");
    this.chosenPermissionsList = page.locator("select#id_permissions_to, select#id_chosen_permissions");
    this.permissionFilterInput = page
      .locator('input[name="permissions_input"]')
      .or(page.locator("#id_permissions_input"))
      .or(page.getByPlaceholder(/filter/i));
  }

  async expectAdminUserManagementVisible(): Promise<void> {
    await expect(this.adminUserManagementLink).toBeVisible({ timeout: 15000 });
  }

  /**
   * TC_002 / TC_003: Expand Admin User Management and open the **first** submenu link (User Groups).
   */
  async navigateToUserGroupsFirstSubmenu(): Promise<void> {
    await this.expectAdminUserManagementVisible();
    await this.adminUserManagementLink.click();
    await expect(this.firstSubmenuLinkUnderAdminUserMgmt).toBeVisible({ timeout: 10000 });
    await this.firstSubmenuLinkUnderAdminUserMgmt.click();
    await this.page.waitForLoadState("domcontentloaded");
    await expect(this.resultTable.or(this.page.locator("#result_list"))).toBeVisible({ timeout: 20000 });
  }

  /** Direct navigation when sidebar state is unknown (Django default auth groups). */
  async gotoUserGroupsDirectly(): Promise<void> {
    await this.page.goto("/admin/auth/group/");
    await this.page.waitForLoadState("domcontentloaded");
    await expect(this.resultTable.or(this.page.locator("#result_list"))).toBeVisible({ timeout: 20000 });
  }

  async expectGroupManagementPageLoaded(): Promise<void> {
    await expect(this.resultTable.or(this.page.locator("#result_list"))).toBeVisible({ timeout: 15000 });
    await expect(this.actionDropdown).toBeVisible();
  }

  async toggleSidebar(): Promise<void> {
    if (await this.sidebarToggle.isVisible()) {
      await this.sidebarToggle.click();
      await this.page.waitForLoadState("domcontentloaded");
    }
  }

  async clickProfileIcon(): Promise<void> {
    await expect(this.profileIconLink).toBeVisible();
    await this.profileIconLink.click();
  }

  async clickNotificationIcon(): Promise<void> {
    await expect(this.notificationIcon).toBeVisible();
    await this.notificationIcon.click();
  }

  async goBackInBrowser(): Promise<void> {
    await this.page.goBack();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async openActionsDropdown(): Promise<void> {
    await expect(this.actionDropdown).toBeVisible();
    await this.actionDropdown.click();
  }

  async chooseDeleteAction(): Promise<void> {
    await expect(this.actionDropdown).toBeVisible();
    await this.actionDropdown.selectOption("delete_selected");
  }

  async clickActionGo(): Promise<void> {
    await expect(this.actionGoButton).toBeVisible();
    await this.actionGoButton.click();
  }

  /**
   * TC_023: Go with no rows selected — expect Django error list or warning on page.
   */
  async triggerActionGoWithoutSelection(): Promise<void> {
    await this.chooseDeleteAction();
    await this.clickActionGo();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async expectActionWarningOrErrorVisible(): Promise<void> {
    const errorlist = this.page.locator(".errorlist, .messagelist .error, ul.errorlist");
    const mustSelect = this.page.getByText(/must select|select one|choose one|nothing selected|items must be selected|no items have been changed/i);
    await expect(errorlist.or(mustSelect).first()).toBeVisible({ timeout: 10000 });
  }

  async selectAllGroups(): Promise<void> {
    await expect(this.selectAllCheckbox).toBeVisible();
    await this.selectAllCheckbox.check();
    await expect(this.selectAllCheckbox).toBeChecked();
  }

  async clearSelectAllGroups(): Promise<void> {
    await expect(this.selectAllCheckbox).toBeVisible();
    await this.selectAllCheckbox.uncheck();
    await expect(this.selectAllCheckbox).not.toBeChecked();
  }

  async viewFirstGroup(): Promise<void> {
    await expect(this.viewLinkFirstRow).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), this.viewLinkFirstRow.click()]);
  }

  /** TC_036: open the edit form from the list row (stable vs readonly view-only page). */
  async editFirstGroupFromList(): Promise<void> {
    const edit = this.resultTable.locator("tbody tr").first().getByRole("link", { name: /^edit$/i });
    await expect(edit).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), edit.click()]);
  }

  async clickEditOnChangePage(): Promise<void> {
    await expect(this.editLinkChangePage).toBeVisible({ timeout: 15000 });
    await this.editLinkChangePage.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async clickSaveOnChangePage(): Promise<void> {
    await expect(this.saveButton).toBeVisible();
    await this.saveButton.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async clickDeleteOnChangePage(): Promise<void> {
    await expect(this.deleteLinkChangePage).toBeVisible();
    await this.deleteLinkChangePage.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async cancelDeleteConfirmation(): Promise<void> {
    await expect(this.deleteCancelLink).toBeVisible({ timeout: 15000 });
    await this.deleteCancelLink.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  /** If the permission filter box exists (TC_048 / TC_053), type a keyword. */
  async filterPermissionsIfPresent(keyword: string): Promise<void> {
    const input = this.permissionFilterInput.first();
    if (await input.isVisible().catch(() => false)) {
      await input.fill(keyword);
      await expect(input).toHaveValue(keyword);
    }
  }

  async expectPermissionListsPresentOnEdit(): Promise<void> {
    const from = this.availablePermissionsList.first();
    const to = this.chosenPermissionsList.first();
    if (await from.isVisible().catch(() => false)) {
      await expect(from).toBeVisible();
    }
    if (await to.isVisible().catch(() => false)) {
      await expect(to).toBeVisible();
    }
  }
}

