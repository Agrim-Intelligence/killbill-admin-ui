import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { PaymentsPage } from "../../pages/PaymentsPage.page";
import { usersSignInTenantsPaymentsData } from "../../data/users-sign-in--tenants--payments/open-payments-page-and-verify-heading.data";

test("Open payments page and verify heading", { tag: ["@id:t_081ba062", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const paymentsPage = new PaymentsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsPaymentsData.openPaymentsPageAndVerifyHeading.username, usersSignInTenantsPaymentsData.openPaymentsPageAndVerifyHeading.password);
  // Step 2 opens "/payments" by its address, as the approved plan says.
  await page.goto("/payments");
  await tenantsPage.save(usersSignInTenantsPaymentsData.openPaymentsPageAndVerifyHeading.kbTenantId);
  // Step 2 opens "/payments" by its address, as the approved plan says.
  await page.goto("/payments");
  // Then 1
  await expect(page).toHaveURL("/payments");
  await paymentsPage.expectLoaded();
});
