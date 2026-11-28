import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { ReleaseNotesPage } from "../../pages/ReleaseNotesPage.page";
import { adminAccessToWhatData } from "../../data/admin-access-to-what/admin-views-what-s-new-page.data";

test("Admin views What's new page", { tag: ["@id:t_37e6226a", "@feature:admin-features"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const releaseNotesPage = new ReleaseNotesPage(page);
  await usersSignInPage.signIn(adminAccessToWhatData.adminViewsWhatSNewPage.username, adminAccessToWhatData.adminViewsWhatSNewPage.password);
  await page.goto("/release-notes");
  await tenantsPage.tenants(adminAccessToWhatData.adminViewsWhatSNewPage.kbTenantId);
  await page.goto("/release-notes");
  await expect(page).toHaveURL("/release-notes");
  await releaseNotesPage.expectLoaded();
});
