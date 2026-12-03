import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { AccountsPage2 } from "../../pages/AccountsPage2.page";
import { supportUserOpensCustomerData } from "../../data/support-user-opens-customer/support-opens-account-default-test-002-and-sees-its-name.data";

test("Support opens account default-test-002 and sees its name", { tag: ["@id:t_b0e7fdd7", "@feature:admin-features"], annotation: [{ type: "issue", description: "KAN-55" }, { type: "needs", description: "account default-test-002" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const accountsPage = new AccountsPage(page);
  const accountsPage2 = new AccountsPage2(page);
  await usersSignInPage.signIn(supportUserOpensCustomerData.supportOpensAccountDefaultTest002AndSeesItsName.username, supportUserOpensCustomerData.supportOpensAccountDefaultTest002AndSeesItsName.password);
  await tenantsPage.tenants(supportUserOpensCustomerData.supportOpensAccountDefaultTest002AndSeesItsName.kbTenantId);
  await homePage.accountsViewAll();
  await accountsPage.accounts(supportUserOpensCustomerData.supportOpensAccountDefaultTest002AndSeesItsName.namedRecord);
  // Then 1
  await expect(page).toHaveURL(/\/accounts\//);
  await accountsPage2.expectLoaded(supportUserOpensCustomerData.supportOpensAccountDefaultTest002AndSeesItsName.namedRecord);
  // Then 1
  await accountsPage2.expectLoaded2(supportUserOpensCustomerData.supportOpensAccountDefaultTest002AndSeesItsName.expected1);
});
