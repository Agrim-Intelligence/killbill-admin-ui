import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { AccountsPage2 } from "../../pages/AccountsPage2.page";
import { usersSignInTenantsHomeAccountsAccountsPage2Data } from "../../data/users-sign-in--tenants--home--accounts--accounts-page2/view-account-details-for-default-test-002.data";

test("View account details for default-test-002", { tag: ["@id:t_ce2057fe", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "needs", description: "default-test-002" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const accountsPage = new AccountsPage(page);
  const accountsPage2 = new AccountsPage2(page);
  await usersSignInPage.signIn(usersSignInTenantsHomeAccountsAccountsPage2Data.viewAccountDetailsForDefaultTest002.username, usersSignInTenantsHomeAccountsAccountsPage2Data.viewAccountDetailsForDefaultTest002.password);
  await tenantsPage.tenants(usersSignInTenantsHomeAccountsAccountsPage2Data.viewAccountDetailsForDefaultTest002.kbTenantId);
  await homePage.accountsViewAll();
  await accountsPage.accounts(usersSignInTenantsHomeAccountsAccountsPage2Data.viewAccountDetailsForDefaultTest002.namedRecord);
  await accountsPage2.expectLoaded(usersSignInTenantsHomeAccountsAccountsPage2Data.viewAccountDetailsForDefaultTest002.namedRecord);
  // Then 1
  await accountsPage2.expectLoaded2(usersSignInTenantsHomeAccountsAccountsPage2Data.viewAccountDetailsForDefaultTest002.expected1);
  await expect(page).toHaveURL(/\/accounts\/[0-9a-f-]+/);
});
