import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { AccountsPage2 } from "../../pages/AccountsPage2.page";
import { openCustomerAccountFromData } from "../../data/open-customer-account-from/support-opens-account-default-test-004-from-the-accounts-list.data";

test("Support opens account default-test-004 from the accounts list", { tag: ["@id:t_cc5e3689", "@feature:admin-features"], annotation: [{ type: "issue", description: "KAN-60" }, { type: "needs", description: "account default-test-004" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const accountsPage = new AccountsPage(page);
  const accountsPage2 = new AccountsPage2(page);
  await usersSignInPage.signIn(openCustomerAccountFromData.supportOpensAccountDefaultTest004FromTheAccountsList.username, openCustomerAccountFromData.supportOpensAccountDefaultTest004FromTheAccountsList.password);
  await tenantsPage.tenants(openCustomerAccountFromData.supportOpensAccountDefaultTest004FromTheAccountsList.kbTenantId);
  await homePage.accountsViewAll();
  await accountsPage.accounts(openCustomerAccountFromData.supportOpensAccountDefaultTest004FromTheAccountsList.namedRecord);
  await accountsPage2.expectLoaded(openCustomerAccountFromData.supportOpensAccountDefaultTest004FromTheAccountsList.namedRecord);
  await expect(page).toHaveURL(/\/accounts\/[0-9a-f-]+/);
});
