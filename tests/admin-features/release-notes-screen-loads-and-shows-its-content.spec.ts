import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { ReleaseNotesPage } from "../../pages/ReleaseNotesPage.page";
import { releaseNotesScreenLoadingData } from "../../data/release-notes-screen-loading/release-notes-screen-loads-and-shows-its-content.data";

test("Release notes screen loads and shows its content", { tag: ["@id:t_1e05546a", "@feature:admin-features"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const releaseNotesPage = new ReleaseNotesPage(page);
  await usersSignInPage.signIn(releaseNotesScreenLoadingData.releaseNotesScreenLoadsAndShowsItsContent.username, releaseNotesScreenLoadingData.releaseNotesScreenLoadsAndShowsItsContent.password);
  await tenantsPage.tenants(releaseNotesScreenLoadingData.releaseNotesScreenLoadsAndShowsItsContent.kbTenantId);
  // Step 4 opens "/release-notes" by its address, as the approved plan says.
  await page.goto("/release-notes");
  await expect(page).toHaveURL("/release-notes");
  await releaseNotesPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL(/\/release-notes/);
});
