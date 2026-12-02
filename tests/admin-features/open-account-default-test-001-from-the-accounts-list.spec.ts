import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { AccountsPage } from "../../pages/AccountsPage.page";
import { AccountsPage2 } from "../../pages/AccountsPage2.page";
import { supportCanOpenTheData } from "../../data/support-can-open-the/open-account-default-test-001-from-the-accounts-list.data";

test("Open account default-test-001 from the accounts list", { tag: ["@id:t_124c48c8", "@feature:admin-features"], annotation: [{ type: "issue", description: "KAN-47" }, { type: "needs", description: "default-test-001" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const accountsPage = new AccountsPage(page);
  const accountsPage2 = new AccountsPage2(page);
  await usersSignInPage.signIn(supportCanOpenTheData.openAccountDefaultTest001FromTheAccountsList.username, supportCanOpenTheData.openAccountDefaultTest001FromTheAccountsList.password);
  await tenantsPage.tenants(supportCanOpenTheData.openAccountDefaultTest001FromTheAccountsList.kbTenantId);
  await homePage.accountsViewAll();
  await accountsPage.openFirstLinkInNameTable();
  // Then 1
  await accountsPage2.expectLoaded();
  // Then 1
  await expect(page).toHaveURL(/\/accounts\/[0-9a-f-]+$/);
});
