import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { AccountsPage2 } from "../../pages/AccountsPage2.page";
import { supportOpensCustomerAccountData } from "../../data/support-opens-customer-account/support-opens-account-default-test-003-from-the-accounts-list.data";

test("Support opens account default-test-003 from the accounts list", { tag: ["@id:t_fbc32861", "@feature:admin-features"], annotation: [{ type: "issue", description: "KAN-59" }, { type: "needs", description: "account default-test-003" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const accountsPage = new AccountsPage(page);
  const accountsPage2 = new AccountsPage2(page);
  await usersSignInPage.signIn(supportOpensCustomerAccountData.supportOpensAccountDefaultTest003FromTheAccountsList.username, supportOpensCustomerAccountData.supportOpensAccountDefaultTest003FromTheAccountsList.password);
  await tenantsPage.tenants(supportOpensCustomerAccountData.supportOpensAccountDefaultTest003FromTheAccountsList.kbTenantId);
  await homePage.accountsViewAll();
  await accountsPage.accounts(supportOpensCustomerAccountData.supportOpensAccountDefaultTest003FromTheAccountsList.namedRecord);
  await accountsPage2.expectLoaded(supportOpensCustomerAccountData.supportOpensAccountDefaultTest003FromTheAccountsList.namedRecord);
  // Then 1
  await accountsPage2.expectLoaded2(supportOpensCustomerAccountData.supportOpensAccountDefaultTest003FromTheAccountsList.expected1);
  await expect(page).toHaveURL(/\/accounts\/[0-9a-f-]+/);
});
