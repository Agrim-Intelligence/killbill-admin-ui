import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { usersSignInTenantsHomeData } from "../../data/users-sign-in--tenants--home/admin-user-accesses-the-payments-screen-zone.data";

test("Admin user accesses the Payments screen zone", { tag: ["@id:t_475d10ab", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomeData.adminUserAccessesThePaymentsScreenZone.username, usersSignInTenantsHomeData.adminUserAccessesThePaymentsScreenZone.password);
  await tenantsPage.tenants(usersSignInTenantsHomeData.adminUserAccessesThePaymentsScreenZone.kbTenantId);
  await homePage.paymentsViewAll();
  // Then 1
  await expect(page).toHaveURL(/\/payments/);
});
