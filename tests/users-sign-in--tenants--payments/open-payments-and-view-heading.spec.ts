import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { PaymentsPage } from "../../pages/PaymentsPage.page";
import { usersSignInTenantsPaymentsData } from "../../data/users-sign-in--tenants--payments/open-payments-and-view-heading.data";

test("Open payments and view heading", { tag: ["@id:t_58a6d8f3", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const paymentsPage = new PaymentsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsPaymentsData.openPaymentsAndViewHeading.username, usersSignInTenantsPaymentsData.openPaymentsAndViewHeading.password);
  await tenantsPage.save(usersSignInTenantsPaymentsData.openPaymentsAndViewHeading.kbTenantId);
  // Step 2 opens "/payments" by its address, as the approved plan says.
  await page.goto("/payments");
  await paymentsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL("/payments");
});
