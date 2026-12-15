import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { KpmPage } from "../../pages/KpmPage.page";
import { usersSignInTenantsHomeKpmData } from "../../data/users-sign-in--tenants--home--kpm/admin-navigates-to-plugins-from-home-screen.data";

test("Admin navigates to plugins from home screen", { tag: ["@id:t_d1f39000", "@feature:core", "@effects:unreviewed"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "unreviewed" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const kpmPage = new KpmPage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomeKpmData.adminNavigatesToPluginsFromHomeScreen.username, usersSignInTenantsHomeKpmData.adminNavigatesToPluginsFromHomeScreen.password);
  await tenantsPage.tenants(usersSignInTenantsHomeKpmData.adminNavigatesToPluginsFromHomeScreen.kbTenantId);
  await homePage.pluginsInstallAndUninstall();
  await kpmPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL("/kpm");
});
