import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { PaymentsPage } from "../../pages/PaymentsPage.page";
import { usersSignInTenantsPaymentsData } from "../../data/users-sign-in--tenants--payments/admin-signs-in-selects-tenant-and-views-payments-page.data";

test("Admin signs in, selects tenant, and views Payments page", { tag: ["@id:t_f8fd5f86", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const paymentsPage = new PaymentsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsPaymentsData.adminSignsInSelectsTenantAndViewsPaymentsPage.username, usersSignInTenantsPaymentsData.adminSignsInSelectsTenantAndViewsPaymentsPage.password);
  await tenantsPage.save(usersSignInTenantsPaymentsData.adminSignsInSelectsTenantAndViewsPaymentsPage.kbTenantId);
  await page.goto("/payments");
  // Then 1
  await expect(page).toHaveURL("/payments");
  await paymentsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL(/\/payments/);
   // Then 2
  await expect(page.locator("#payments-heading")).toHaveText("Payments");
});
