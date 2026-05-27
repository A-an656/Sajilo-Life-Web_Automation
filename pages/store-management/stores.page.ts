import { expect, Locator, Page } from "@playwright/test";

/**
 * Store Management admin changelist (accounts/store): sidebar, filters, Export CSV modal,
 * Add Store, and table actions. Toolbar fields scoped to #store_name__icontains where present.
 */
export class StoreManagementPage {
  private readonly page: Page;

  private readonly storeManagementNavLink: Locator;
  private readonly sidebarToggle: Locator;

  private readonly profileIconLink: Locator;
  private readonly notificationIcon: Locator;

  private readonly storeFilterRow: Locator;
  private readonly storeNameFilterInput: Locator;
  private readonly filterGoButton: Locator;
  private readonly resetFiltersLink: Locator;

  private readonly exportStoreCsvButton: Locator;
  private readonly exportConfirmationModal: Locator;
  private readonly exportCancelButton: Locator;
  private readonly exportConfirmButton: Locator;
  private readonly exportModalCloseButton: Locator;

  private readonly addStoreLink: Locator;
  private readonly actionDropdown: Locator;
  private readonly actionGoButton: Locator;

  private readonly selectAllCheckbox: Locator;
  private readonly resultTable: Locator;

  constructor(page: Page) {
    this.page = page;

    this.storeManagementNavLink = page.getByRole("link", { name: /store management/i });
    this.sidebarToggle = page
      .locator('[data-widget="pushmenu"]')
      .or(page.locator(".navbar-toggler"))
      .or(page.getByRole("button", { name: /toggle|menu/i }))
      .first();

    this.profileIconLink = page.getByRole("link", { name: /user image/i });
    this.notificationIcon = page.locator(".far.fa-bell.fa-2x");

    this.storeFilterRow = page.locator("div.search_field_top").filter({
      has: page.locator("#store_name__icontains"),
    });
    this.storeNameFilterInput = page.locator("#store_name__icontains").or(page.locator("input[name='store_name__icontains']"));
    this.filterGoButton = this.storeFilterRow.locator('input[value="Go"]');
    this.resetFiltersLink = this.storeFilterRow.getByRole("link", { name: /^reset$/i });

    this.exportStoreCsvButton = page.getByRole("button", { name: /export store csv/i });
    this.exportConfirmationModal = page.locator(".modal-content").filter({
      hasText: "Export Confirmation",
    });
    this.exportCancelButton = this.exportConfirmationModal.getByRole("button", { name: /^cancel$/i });
    this.exportConfirmButton = this.exportConfirmationModal.getByRole("button", { name: /^confirm$/i });
    this.exportModalCloseButton = this.exportConfirmationModal.getByRole("button", { name: /close/i });

    this.addStoreLink = page.getByRole("link", { name: /add store/i }).or(page.getByRole("button", { name: /add store/i }));
    this.actionDropdown = page.locator('select[name="action"]');
    this.actionGoButton = page.locator(".actions").locator('button:has-text("Go"), input[value="Go"]').first();

    this.selectAllCheckbox = page
      .locator("table#result_list")
      .getByRole("checkbox", { name: /select all objects on this page for an action/i })
      .first();
    this.resultTable = page.locator("table#result_list");
  }

  async navigateToStoreManagement(): Promise<void> {
    await expect(this.storeManagementNavLink).toBeVisible({ timeout: 15000 });
    await this.storeManagementNavLink.click();
    await this.page.waitForLoadState("domcontentloaded");
    await expect(this.page).toHaveURL(/store/i);
    await expect(this.exportStoreCsvButton).toBeVisible({ timeout: 15000 });
  }

  async gotoStoreManagementDirectly(): Promise<void> {
    await this.page.goto("/admin/accounts/store/");
    await this.page.waitForLoadState("domcontentloaded");
    await expect(this.exportStoreCsvButton).toBeVisible({ timeout: 15000 });
  }

  async toggleSidebar(): Promise<void> {
    if (await this.sidebarToggle.isVisible()) {
      await this.sidebarToggle.click();
      await this.page.waitForLoadState("domcontentloaded");
    }
  }

  async expectStoreManagementPageLoaded(): Promise<void> {
    await expect(this.resultTable.or(this.page.locator("#result_list"))).toBeVisible({ timeout: 15000 });
    await expect(this.exportStoreCsvButton).toBeVisible();
    await expect(this.addStoreLink).toBeVisible();
  }

  async clickProfileIcon(): Promise<void> {
    await expect(this.profileIconLink).toBeVisible();
    await this.profileIconLink.click();
  }

  async clickNotificationIcon(): Promise<void> {
    await expect(this.notificationIcon).toBeVisible();
    await this.notificationIcon.click();
  }

  async enterStoreNameFilter(name: string): Promise<void> {
    await expect(this.storeNameFilterInput).toBeVisible({ timeout: 15000 });
    await this.storeNameFilterInput.fill(name);
  }

  async clickFilterGo(): Promise<void> {
    await expect(this.filterGoButton).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), this.filterGoButton.click()]);
  }

  async searchStoreByNameAndGo(name: string): Promise<void> {
    await this.enterStoreNameFilter(name);
    await this.clickFilterGo();
  }

  async resetStoreFilters(): Promise<void> {
    await expect(this.resetFiltersLink).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), this.resetFiltersLink.click()]);
  }

  async openExportCsvModal(): Promise<void> {
    await expect(this.exportStoreCsvButton).toBeVisible();
    await this.exportStoreCsvButton.click();
    await expect(this.exportConfirmationModal).toBeVisible();
  }

  async cancelExportModal(): Promise<void> {
    await expect(this.exportCancelButton).toBeVisible();
    await this.exportCancelButton.click();
    await expect(this.exportConfirmButton).not.toBeVisible({ timeout: 15000 });
    await expect(this.exportStoreCsvButton).toBeVisible();
  }

  async confirmExportModal(): Promise<void> {
    await expect(this.exportConfirmButton).toBeVisible();
    await this.exportConfirmButton.click();
    await expect(this.exportConfirmButton).not.toBeVisible({ timeout: 15000 });
    await expect(this.exportStoreCsvButton).toBeVisible();
  }

  async closeExportModalWithX(): Promise<void> {
    await expect(this.exportModalCloseButton).toBeVisible();
    await this.exportModalCloseButton.click();
    await expect(this.exportConfirmButton).not.toBeVisible({ timeout: 15000 });
    await expect(this.exportStoreCsvButton).toBeVisible();
  }

  async openActionsDropdown(): Promise<void> {
    await expect(this.actionDropdown).toBeVisible();
    await this.actionDropdown.click();
  }

  async selectAllStores(): Promise<void> {
    await expect(this.selectAllCheckbox).toBeVisible();
    await this.selectAllCheckbox.check();
    await expect(this.selectAllCheckbox).toBeChecked();
  }

  async clearSelectAllStores(): Promise<void> {
    await expect(this.selectAllCheckbox).toBeVisible();
    await this.selectAllCheckbox.uncheck();
    await expect(this.selectAllCheckbox).not.toBeChecked();
  }

  async clickAddStore(): Promise<void> {
    await expect(this.addStoreLink).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), this.addStoreLink.click()]);
  }

  async viewFirstStoreInList(): Promise<void> {
    const view = this.resultTable.locator("tbody tr").first().getByRole("link", { name: /^view$/i });
    await expect(view).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), view.click()]);
  }

  async goBackInBrowser(): Promise<void> {
    await this.page.goBack();
    await this.page.waitForLoadState("domcontentloaded");
  }
}

