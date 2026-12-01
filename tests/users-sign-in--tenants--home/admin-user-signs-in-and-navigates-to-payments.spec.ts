import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { usersSignInTenantsHomeData } from "../../data/users-sign-in--tenants--home/admin-user-signs-in-and-navigates-to-payments.data";

test("Admin user signs in and navigates to Payments", { tag: ["@id:t_dd58e630", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomeData.adminUserSignsInAndNavigatesToPayments.username, usersSignInTenantsHomeData.adminUserSignsInAndNavigatesToPayments.password);
  await tenantsPage.tenants(usersSignInTenantsHomeData.adminUserSignsInAndNavigatesToPayments.kbTenantId);
  await homePage.paymentsViewAll();
  // Then 1
  await expect(page).toHaveURL("/payments");
});
