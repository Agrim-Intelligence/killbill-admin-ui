import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { PaymentsPage } from "../../pages/PaymentsPage.page";
import { adminAccessToPaymentsData } from "../../data/admin-access-to-payments/admin-navigates-to-payments-page.data";

test("Admin navigates to Payments page", { tag: ["@id:t_dd5d3110", "@feature:invoicing"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const paymentsPage = new PaymentsPage(page);
  await usersSignInPage.signIn(adminAccessToPaymentsData.adminNavigatesToPaymentsPage.username, adminAccessToPaymentsData.adminNavigatesToPaymentsPage.password);
  await tenantsPage.tenants(adminAccessToPaymentsData.adminNavigatesToPaymentsPage.kbTenantId);
  await page.goto("/payments");
  // Then 1
  await expect(page).toHaveURL("/payments");
  await paymentsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL(/\/payments/);
});
