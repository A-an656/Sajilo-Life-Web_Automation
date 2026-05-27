import { test as base } from "@playwright/test";

import { LoginPage } from "../pages/auth/login.page";
import { LogoutPage } from "../pages/auth/logout.page";
import { DashboardPage } from "../pages/dashboard/dashboard.page";
import { UserGroupRolesPage } from "../pages/admin-user-management/user-group-roles.page";
import { UsersPage } from "../pages/admin-user-management/users.page";
import { PlatformOffersManagementPage } from "../pages/offer-management/platform-offers.page";
import { StoreOfferManagementPage } from "../pages/offer-management/store-offers.page";
import { StoreManagementPage } from "../pages/store-management/stores.page";
import { SidebarPage } from "../pages/shared/sidebar.page";
import { NavbarPage } from "../pages/shared/navbar.page";
import { AllInOnePage } from "../pages/allinone/allinone-page";

type AdminFixtures = {
  loginPage: LoginPage;
  logoutPage: LogoutPage;
  dashboardPage: DashboardPage;
  userGroupRolesPage: UserGroupRolesPage;
  usersPage: UsersPage;
  platformOffersManagementPage: PlatformOffersManagementPage;
  storeOfferManagementPage: StoreOfferManagementPage;
  storeManagementPage: StoreManagementPage;
  sidebarPage: SidebarPage;
  navbarPage: NavbarPage;
  allInOnePage: AllInOnePage;
};

type testFixtures = AdminFixtures;

export const test = base.extend<testFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  logoutPage: async ({ page }, use) => {
    await use(new LogoutPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  userGroupRolesPage: async ({ page }, use) => {
    await use(new UserGroupRolesPage(page));
  },

  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },

  platformOffersManagementPage: async ({ page }, use) => {
    await use(new PlatformOffersManagementPage(page));
  },

  storeOfferManagementPage: async ({ page }, use) => {
    await use(new StoreOfferManagementPage(page));
  },

  storeManagementPage: async ({ page }, use) => {
    await use(new StoreManagementPage(page));
  },

  sidebarPage: async ({ page }, use) => {
    await use(new SidebarPage(page));
  },

  navbarPage: async ({ page }, use) => {
    await use(new NavbarPage(page));
  },

  allInOnePage: async ({ page }, use) => {
    await use(new AllInOnePage(page));
  },
});

export { expect } from "@playwright/test";
