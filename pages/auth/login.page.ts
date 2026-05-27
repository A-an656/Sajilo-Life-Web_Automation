import type { Locator, Page } from "@playwright/test";
import { BasePage } from "../shared/base.page";
import { ADMIN } from "../../constants/urls";

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", { name: "Log In" });
  }

  async gotoLoginPage(): Promise<void> {
    await this.goto(ADMIN.login);
    // await this.waitForAdminShell();
  }

  /** Preferred path: uses highlighted interactions for demo visibility. */
  async loginAs(username: string, password: string): Promise<void> {
    await this.h.fill(this.usernameInput, username);
    await this.h.fill(this.passwordInput, password);
    await this.h.click(this.loginButton);
  }
}
