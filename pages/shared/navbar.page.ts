import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";

export class NavbarPage {
  readonly notificationIcon: Locator;
  readonly profileIcon: Locator;
  readonly sidebarToggle: Locator;

  constructor(private readonly page: Page) {
    this.notificationIcon = page.locator(".far.fa-bell.fa-2x");
    this.profileIcon = page.locator(".user-image.img-circle.elevation-2");
    this.sidebarToggle = page
      .locator('[data-widget="pushmenu"]')
      .or(page.locator(".navbar-toggler"))
      .or(page.locator("img[src='/media/line_bar.png']"))
      .first();
  }

  async toggleSidebar(): Promise<void> {
    if (await this.sidebarToggle.isVisible().catch(() => false)) {
      await this.sidebarToggle.click();
      await this.page.waitForLoadState("domcontentloaded");
    }
  }

  async openNotifications(): Promise<void> {
    await expect(this.notificationIcon).toBeVisible({ timeout: 15000 });
    await this.notificationIcon.click();
  }

  async openProfileMenu(): Promise<void> {
    await expect(this.profileIcon).toBeVisible({ timeout: 15000 });
    await this.profileIcon.click();
  }
}

