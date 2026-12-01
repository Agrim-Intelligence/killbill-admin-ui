import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { usersSignInTenantsHomeData } from "../../data/users-sign-in--tenants--home/navigate-to-what-s-new-page-after-sign-in.data";

test("Navigate to What's new page after sign in", { tag: ["@id:t_13f52a7d", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomeData.navigateToWhatSNewPageAfterSignIn.username, usersSignInTenantsHomeData.navigateToWhatSNewPageAfterSignIn.password);
  await tenantsPage.tenants(usersSignInTenantsHomeData.navigateToWhatSNewPageAfterSignIn.kbTenantId);
  await homePage.whatSNew();
  // Then 1
  await expect(page).toHaveURL(/\/release-notes/);
});
