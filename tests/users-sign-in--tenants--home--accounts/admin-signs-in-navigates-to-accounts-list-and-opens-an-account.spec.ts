import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { usersSignInTenantsHomeAccountsData } from "../../data/users-sign-in--tenants--home--accounts/admin-signs-in-navigates-to-accounts-list-and-opens-an-account.data";

test("Admin signs in, navigates to accounts list, and opens an account", { tag: ["@id:t_e2036229", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const accountsPage = new AccountsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomeAccountsData.adminSignsInNavigatesToAccountsListAndOpensAnAccount.username, usersSignInTenantsHomeAccountsData.adminSignsInNavigatesToAccountsListAndOpensAnAccount.password);
  await tenantsPage.tenants(usersSignInTenantsHomeAccountsData.adminSignsInNavigatesToAccountsListAndOpensAnAccount.kbTenantId);
  await homePage.accountsViewAll();
  // Then 1
  await expect(page).toHaveURL("/accounts");
  await accountsPage._68f78de50bfc41a691b7();
  // Then 2
  await expect(page).toHaveURL(/\/accounts\//);
});
