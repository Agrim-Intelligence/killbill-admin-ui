import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { AccountsPage2 } from "../../pages/AccountsPage2.page";
import { openCustomerAccountFromData } from "../../data/open-customer-account-from/support-user-opens-account-default-test-003-from-the-accounts-list.data";

test("Support user opens account default-test-003 from the accounts list", { tag: ["@id:t_35cf2281", "@feature:admin-features"], annotation: [{ type: "issue", description: "KAN-64" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const accountsPage = new AccountsPage(page);
  const accountsPage2 = new AccountsPage2(page);
  await usersSignInPage.signIn(openCustomerAccountFromData.supportUserOpensAccountDefaultTest003FromTheAccountsList.username, openCustomerAccountFromData.supportUserOpensAccountDefaultTest003FromTheAccountsList.password);
  await tenantsPage.tenants(openCustomerAccountFromData.supportUserOpensAccountDefaultTest003FromTheAccountsList.kbTenantId);
  await homePage.accountsViewAll();
  await accountsPage.accounts(openCustomerAccountFromData.supportUserOpensAccountDefaultTest003FromTheAccountsList.namedRecord);
  await accountsPage2.expectLoaded(openCustomerAccountFromData.supportUserOpensAccountDefaultTest003FromTheAccountsList.namedRecord);
  // Then 1
  await accountsPage2.expectLoaded2(openCustomerAccountFromData.supportUserOpensAccountDefaultTest003FromTheAccountsList.expected1);
  await expect(page).toHaveURL(/\/accounts\/[0-9a-f-]+/);
});
