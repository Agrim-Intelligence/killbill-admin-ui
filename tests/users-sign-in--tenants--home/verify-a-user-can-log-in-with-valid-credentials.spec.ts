import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { usersSignInTenantsHomeData } from "../../data/users-sign-in--tenants--home/verify-a-user-can-log-in-with-valid-credentials.data";

test("Verify a user can log in with valid credentials", { tag: ["@id:t_625f4076", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomeData.verifyAUserCanLogInWithValidCredentials.username, usersSignInTenantsHomeData.verifyAUserCanLogInWithValidCredentials.password);
  await tenantsPage.tenants(usersSignInTenantsHomeData.verifyAUserCanLogInWithValidCredentials.kbTenantId);
  // Then 1
  await expect(page).toHaveURL("/home");
  await homePage.expectLoaded(usersSignInTenantsHomeData.verifyAUserCanLogInWithValidCredentials.username);
  // Then 1
  await expect(page).toHaveURL("/home");
  // Then 1
  await homePage.expectLoaded2();
});
