import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { PaymentsPage } from "../../pages/PaymentsPage.page";
import { usersSignInTenantsHomePaymentsData } from "../../data/users-sign-in--tenants--home--payments/admin-opens-payments-and-sees-page-heading.data";

test("Admin opens Payments and sees page heading", { tag: ["@id:t_6ca3bb97", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const paymentsPage = new PaymentsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomePaymentsData.adminOpensPaymentsAndSeesPageHeading.username, usersSignInTenantsHomePaymentsData.adminOpensPaymentsAndSeesPageHeading.password);
  await tenantsPage.tenants(usersSignInTenantsHomePaymentsData.adminOpensPaymentsAndSeesPageHeading.kbTenantId);
  await homePage.paymentsViewAll();
  await paymentsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL("/payments");
});
