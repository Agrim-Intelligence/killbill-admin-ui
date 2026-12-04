import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { adminAccountManagementData } from "../../data/admin-account-management/admin-views-customer-accounts-list.data";

test("Admin views customer accounts list", { tag: ["@id:t_c5de37eb", "@feature:admin-features"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const accountsPage = new AccountsPage(page);
  await usersSignInPage.signIn(adminAccountManagementData.adminViewsCustomerAccountsList.username, adminAccountManagementData.adminViewsCustomerAccountsList.password);
  await page.goto("/accounts");
  await tenantsPage.tenants(adminAccountManagementData.adminViewsCustomerAccountsList.kbTenantId);
  await page.goto("/accounts");
  // Then 1
  await accountsPage.expectLoaded();
  // Then 2
  await expect(page).toHaveURL("/accounts");
});
