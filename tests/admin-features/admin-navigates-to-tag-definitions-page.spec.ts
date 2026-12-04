import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { TagDefinitionsPage } from "../../pages/TagDefinitionsPage.page";
import { adminAccessToTagData } from "../../data/admin-access-to-tag/admin-navigates-to-tag-definitions-page.data";

test("Admin navigates to Tag Definitions page", { tag: ["@id:t_214f11b3", "@feature:admin-features"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const tagDefinitionsPage = new TagDefinitionsPage(page);
  await usersSignInPage.signIn(adminAccessToTagData.adminNavigatesToTagDefinitionsPage.username, adminAccessToTagData.adminNavigatesToTagDefinitionsPage.password);
  await tenantsPage.tenants(adminAccessToTagData.adminNavigatesToTagDefinitionsPage.kbTenantId);
  await page.goto("/tag_definitions");
  // Then 1
  await expect(page).toHaveURL("/tag_definitions");
  await tagDefinitionsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL("/tag_definitions");
  // Then 1
  await expect(page).toHaveURL(/\/tag_definitions/);
});
