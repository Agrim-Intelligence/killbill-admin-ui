import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { PaymentsPage } from "../../pages/PaymentsPage.page";
import { usersSignInTenantsPaymentsData } from "../../data/users-sign-in--tenants--payments/open-payments-and-verify-heading.data";

test("Open payments and verify heading", { tag: ["@id:t_c1f6f376", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const paymentsPage = new PaymentsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsPaymentsData.openPaymentsAndVerifyHeading.username, usersSignInTenantsPaymentsData.openPaymentsAndVerifyHeading.password);
  // Step 2 opens "/payments" by its address, as the approved plan says.
  await page.goto("/payments");
  await tenantsPage.save(usersSignInTenantsPaymentsData.openPaymentsAndVerifyHeading.kbTenantId);
  // Step 2 opens "/payments" by its address, as the approved plan says.
  await page.goto("/payments");
  await expect(page).toHaveURL("/payments");
  await paymentsPage.expectLoaded();
});
