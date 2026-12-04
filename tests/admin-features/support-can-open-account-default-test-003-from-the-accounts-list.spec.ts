import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { AccountsPage2 } from "../../pages/AccountsPage2.page";
import { openCustomerAccountFromData } from "../../data/open-customer-account-from/support-can-open-account-default-test-003-from-the-accounts-list.data";

test("Support can open account default-test-003 from the accounts list", { tag: ["@id:t_e98a805c", "@feature:admin-features"], annotation: [{ type: "issue", description: "KAN-61" }, { type: "needs", description: "default test tenant" }, { type: "needs", description: "account default-test-003" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const accountsPage = new AccountsPage(page);
  const accountsPage2 = new AccountsPage2(page);
  await usersSignInPage.signIn(openCustomerAccountFromData.supportCanOpenAccountDefaultTest003FromTheAccountsList.username, openCustomerAccountFromData.supportCanOpenAccountDefaultTest003FromTheAccountsList.password);
  await tenantsPage.tenants(openCustomerAccountFromData.supportCanOpenAccountDefaultTest003FromTheAccountsList.kbTenantId);
  await homePage.accountsViewAll();
  await accountsPage.accounts(openCustomerAccountFromData.supportCanOpenAccountDefaultTest003FromTheAccountsList.namedRecord);
  await accountsPage2.expectLoaded(openCustomerAccountFromData.supportCanOpenAccountDefaultTest003FromTheAccountsList.namedRecord, openCustomerAccountFromData.supportCanOpenAccountDefaultTest003FromTheAccountsList.expected1);
  await expect(page).toHaveURL(/\/accounts\/[0-9a-f-]+/);
});
