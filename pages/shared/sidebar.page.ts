// import type { Locator, Page } from "@playwright/test";
// import { expect } from "@playwright/test";

// export class SidebarPage {
//   constructor(private readonly page: Page) {}

//   private link(name: RegExp): Locator {
//     return this.page.getByRole("link", { name });
//   }

//   async openSection(sectionName: RegExp): Promise<void> {
//     const section = this.link(sectionName);
//     await expect(section).toBeVisible({ timeout: 15000 });
//     await section.click();
//   }

//   async openSubmenu(sectionName: RegExp, childName: RegExp): Promise<void> {
//     const child = this.link(childName);
//     if (!(await child.isVisible().catch(() => false))) {
//       await this.openSection(sectionName);
//     }
//     await expect(child).toBeVisible({ timeout: 15000 });
//     await child.click();
//   }
// }

