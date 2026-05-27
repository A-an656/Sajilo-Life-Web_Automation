import { expect, Locator, Page } from "@playwright/test";

/**
 * Platform Offer admin changelist: sidebar nav, export modal, changelist actions,
 * and date filters scoped to #p_offer_* inputs (avoids strict-mode collisions with other modules).
 */
export class PlatformOffersManagementPage {
  private readonly page: Page;

  // —— Sidebar ——
  private readonly offerManagementLink: Locator;
  private readonly platformOfferLink: Locator;
  private readonly profileIconLink: Locator;
  private readonly notificationIcon: Locator;

  // —— Platform offer filter toolbar (same pattern as Store Offer HTML) ——
  private readonly platformFilterRow: Locator;
  private readonly filterGoButton: Locator;
  private readonly resetFiltersLink: Locator;
  private readonly fromDateInput: Locator;
  private readonly tillDateInput: Locator;

  // —— Export CSV modal ——
  private readonly exportPlatformCsvButton: Locator;
  private readonly exportConfirmationModal: Locator;
  private readonly exportCancelButton: Locator;
  private readonly exportConfirmButton: Locator;

  // —— Changelist (actions + table) ——
  private readonly selectAllCheckbox: Locator;
  private readonly actionDropdown: Locator;
  private readonly actionGoButton: Locator;

  private readonly deactivateLink: Locator;
  private readonly activateLink: Locator;
  private readonly viewLink: Locator;
  private readonly editLink: Locator;

  private readonly deleteCancelLink: Locator;
  private readonly deleteConfirmButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.offerManagementLink = page.getByRole("link", { name: /offer management/i });
    this.platformOfferLink = page.getByRole("link", { name: /platform offer/i });
    this.profileIconLink = page.getByRole("link", { name: /user image/i });
    this.notificationIcon = page.locator(".far.fa-bell.fa-2x");

    this.platformFilterRow = page.locator("div.search_field_top").filter({
      has: page.locator("#p_offer_from_date__gte"),
    });
    this.fromDateInput = page.locator("#p_offer_from_date__gte");
    this.tillDateInput = page.locator("#p_offer_to_date__lte");
    this.filterGoButton = this.platformFilterRow.locator('input[value="Go"]');
    this.resetFiltersLink = this.platformFilterRow.getByRole("link", { name: /^reset$/i });

    this.exportPlatformCsvButton = page.getByRole("button", {
      name: /export platform offers csv/i,
    });
    this.exportConfirmationModal = page.locator(".modal-content").filter({
      hasText: "Export Confirmation",
    });
    this.exportCancelButton = this.exportConfirmationModal.getByRole("button", { name: /^cancel$/i });
    this.exportConfirmButton = this.exportConfirmationModal.getByRole("button", { name: /^confirm$/i });

    this.selectAllCheckbox = page
      .locator("table#result_list")
      .getByRole("checkbox", { name: /select all objects on this page for an action/i })
      .first();
    this.actionDropdown = page.locator('select[name="action"]');
    this.actionGoButton = page.locator(".actions").locator('button:has-text("Go"), input[value="Go"]').first();

    this.deactivateLink = page.locator("table#result_list tbody tr").first().getByRole("link", { name: /^deactivate$/i });
    this.activateLink = page.locator("table#result_list tbody tr").first().getByRole("link", { name: /^activate$/i });
    this.viewLink = page.locator("table#result_list tbody tr").first().getByRole("link", { name: /^view$/i });
    this.editLink = page.locator("table#result_list tbody tr").first().getByRole("link", { name: /^edit$/i });

    this.deleteCancelLink = page.getByRole("link", { name: /no, take me back/i });
    // Django copy often uses a typographic apostrophe in “I’m” (U+2019)
    this.deleteConfirmButton = page.getByRole("button", { name: /yes,?\s*i.m sure/i });
  }

  /** Changelist search: custom admin themes vary; try stable fallbacks in order. */
  private searchField(): Locator {
    return this.page.locator('input[name="q"]').or(this.page.getByRole("searchbox")).or(this.page.getByPlaceholder(/search/i)).first();
  }

  private rowCheckboxByValue(pk: string): Locator {
    return this.page.locator(`table#result_list tbody input[name="_selected_action"][value="${pk}"]`);
  }

  /** Primary keys for visible data rows (tbody), top to bottom. */
  async listVisibleRowPks(): Promise<string[]> {
    const rowInputs = this.page.locator("table#result_list tbody input[name='_selected_action']");
    const n = await rowInputs.count();
    const pks: string[] = [];
    for (let i = 0; i < n; i++) {
      const v = await rowInputs.nth(i).getAttribute("value");
      if (v) {
        pks.push(v);
      }
    }
    return pks;
  }

  async navigateToPlatformOffers(): Promise<void> {
    await expect(this.offerManagementLink).toBeVisible({ timeout: 15000 });
    await this.offerManagementLink.scrollIntoViewIfNeeded();
    await this.offerManagementLink.click();
    await this.page.waitForLoadState("domcontentloaded");

    // Sidebar submenu can take a moment to expand/render in this admin theme.
    await expect(this.platformOfferLink).toBeVisible({ timeout: 15000 });
    await this.platformOfferLink.scrollIntoViewIfNeeded();
    await this.platformOfferLink.click();
    await expect(this.fromDateInput).toBeVisible();
    await this.page.waitForLoadState("domcontentloaded");
    await expect(this.exportPlatformCsvButton).toBeVisible();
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

  async exportCSV(): Promise<void> {
    await expect(this.exportPlatformCsvButton).toBeVisible();
    await this.exportPlatformCsvButton.click();
    await expect(this.exportConfirmationModal).toBeVisible();
  }

  async cancelExportPopup(): Promise<void> {
    await expect(this.exportCancelButton).toBeVisible();
    await this.exportCancelButton.click();
    await expect(this.exportConfirmButton).not.toBeVisible({ timeout: 15000 });
    await expect(this.exportPlatformCsvButton).toBeVisible();
  }

  async confirmExportPopup(): Promise<void> {
    await expect(this.exportConfirmButton).toBeVisible();
    await this.exportConfirmButton.click();
    await expect(this.exportConfirmButton).not.toBeVisible({ timeout: 15000 });
    await expect(this.fromDateInput).toBeVisible();
  }

  async selectAllCheckboxes(): Promise<void> {
    await expect(this.selectAllCheckbox).toBeVisible();
    await this.selectAllCheckbox.check();
    await expect(this.selectAllCheckbox).toBeChecked();
  }

  async clearSelectAllCheckboxes(): Promise<void> {
    await expect(this.selectAllCheckbox).toBeVisible();
    await this.selectAllCheckbox.uncheck();
    await expect(this.selectAllCheckbox).not.toBeChecked();
  }

  async selectSingleCheckbox(pk: string): Promise<void> {
    const box = this.rowCheckboxByValue(pk);
    await expect(box).toBeVisible();
    await box.check();
    await expect(box).toBeChecked();
  }

  async clearSingleCheckbox(pk: string): Promise<void> {
    const box = this.rowCheckboxByValue(pk);
    await expect(box).toBeVisible();
    await box.uncheck();
    await expect(box).not.toBeChecked();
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
   * Bulk delete from changelist: expects delete action already selected and row(s) checked.
   * Submits the action bar “Go”, then either cancels or confirms — or leaves the permission-denied
   * screen (this admin build may block deletes without “No, take me back”).
   */
  async performDeleteAction(confirm: boolean): Promise<void> {
    await this.clickActionGo();
    await this.page.waitForLoadState("domcontentloaded");

    const permissionDenied = this.page.getByText(/doesn't have permission to delete|don't have permission to delete|do not have permission/i);
    if (await permissionDenied.isVisible()) {
      await this.page
        .getByRole("link", { name: "PlaformOffers" })
        .or(this.page.getByRole("link", { name: "PlatformOffers" }))
        .or(this.page.locator('a[href="/admin/orders/coupon/"]'))
        .first()
        .click();
      await this.page.waitForLoadState("domcontentloaded");
      await expect(this.exportPlatformCsvButton).toBeVisible();
      return;
    }

    if (confirm) {
      await expect(this.deleteConfirmButton).toBeVisible({ timeout: 15000 });
      await this.deleteConfirmButton.click();
    } else {
      await expect(this.deleteCancelLink).toBeVisible({ timeout: 15000 });
      await this.deleteCancelLink.click();
    }
    await this.page.waitForLoadState("domcontentloaded");
  }

  async searchOffer(query: string): Promise<void> {
    const field = this.searchField();
    await expect(field).toBeVisible({ timeout: 15000 });
    await field.fill(query);
    await field.press("Enter");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async filterByDate(fromDate: string, tillDate: string): Promise<void> {
    await expect(this.fromDateInput).toBeVisible();
    await expect(this.tillDateInput).toBeVisible();
    await this.fromDateInput.fill(fromDate);
    await this.tillDateInput.fill(tillDate);
    await expect(this.fromDateInput).not.toHaveValue("");
    await expect(this.tillDateInput).not.toHaveValue("");
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), this.filterGoButton.click()]);
  }

  async resetFilters(): Promise<void> {
    await expect(this.resetFiltersLink).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), this.resetFiltersLink.click()]);
  }

  async deactivateOffer(): Promise<void> {
    await expect(this.deactivateLink).toBeVisible();
    await this.deactivateLink.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async activateOffer(): Promise<void> {
    await expect(this.activateLink).toBeVisible();
    await this.activateLink.click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async viewOffer(): Promise<void> {
    await expect(this.viewLink).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), this.viewLink.click()]);
  }

  async editOffer(): Promise<void> {
    await expect(this.editLink).toBeVisible();
    await Promise.all([this.page.waitForLoadState("domcontentloaded"), this.editLink.click()]);
  }
}

