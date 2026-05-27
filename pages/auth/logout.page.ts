import type { Locator, Page } from "@playwright/test";
import { expect } from "@playwright/test";
import { BasePage } from "../shared/base.page";

export class LogoutPage extends BasePage {
  readonly profileIcon: Locator;
  readonly signOutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.profileIcon = page.locator(".user-image.img-circle.elevation-2");
    this.signOutLink = page.getByRole("link", { name: /sign out|logout/i });
  }

  async logoutViaUi(): Promise<void> {
    if (await this.profileIcon.isVisible().catch(() => false)) {
      await this.h.click(this.profileIcon);
      if (await this.signOutLink.isVisible().catch(() => false)) {
        await this.h.click(this.signOutLink);
        return;
      }
    }
    await this.logoutDirect();
  }

  async logoutDirect(): Promise<void> {
    try {
      await this.goto("/admin/logout/");
      await this.page.waitForLoadState("domcontentloaded");
      const loginAgain = this.page.getByRole("link", { name: /log in again|log in/i }).first();
      if (await loginAgain.isVisible().catch(() => false)) {
        await this.h.click(loginAgain);
        await this.page.waitForLoadState("domcontentloaded");
      }
    } catch {
      // Some deployments can return non-2xx on /admin/logout/. Fall back to UI/logout-safe navigation.
      await this.page.goto("/admin/", { waitUntil: "domcontentloaded" });
      if (await this.profileIcon.isVisible().catch(() => false)) {
        await this.h.click(this.profileIcon);
        if (await this.signOutLink.isVisible().catch(() => false)) {
          await this.h.click(this.signOutLink);
          await this.page.waitForLoadState("domcontentloaded");
        }
      }
    }
    if (!/\/admin\/(login|logout)\//.test(this.page.url())) {
      await this.page.context().clearCookies();
      await this.page.goto("/admin/login/?next=/admin/", { waitUntil: "domcontentloaded" });
    }
    await expect(this.page).toHaveURL(/\/admin\/(login|logout)\//);
  }
}

