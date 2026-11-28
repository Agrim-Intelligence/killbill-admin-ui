import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { EmbeddedPagePage } from "../../pages/EmbeddedPagePage.page";
import { adminAccessToEmbeddedData } from "../../data/admin-access-to-embedded/admin-signs-in-and-navigates-to-the-embedded-page.data";

test("Admin signs in and navigates to the Embedded page", { tag: ["@id:t_7f8e4566", "@feature:admin-features"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const embeddedPagePage = new EmbeddedPagePage(page);
  await usersSignInPage.signIn(adminAccessToEmbeddedData.adminSignsInAndNavigatesToTheEmbeddedPage.username, adminAccessToEmbeddedData.adminSignsInAndNavigatesToTheEmbeddedPage.password);
  await tenantsPage.tenants(adminAccessToEmbeddedData.adminSignsInAndNavigatesToTheEmbeddedPage.kbTenantId);
  await page.goto("/embedded-page");
  await embeddedPagePage.expectLoaded();
  await expect(page).toHaveURL(/\/embedded-page/);
});
