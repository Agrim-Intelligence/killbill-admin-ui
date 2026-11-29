import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { TagsPage } from "../../pages/TagsPage.page";
import { usersSignInTenantsTagsData } from "../../data/users-sign-in--tenants--tags/access-tags-page-as-admin-and-verify-content.data";

test("Access Tags page as admin and verify content", { tag: ["@id:t_72289915", "@feature:tagging", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const tagsPage = new TagsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsTagsData.accessTagsPageAsAdminAndVerifyContent.username, usersSignInTenantsTagsData.accessTagsPageAsAdminAndVerifyContent.password);
  await tenantsPage.tenants(usersSignInTenantsTagsData.accessTagsPageAsAdminAndVerifyContent.kbTenantId);
  await page.goto("/tags");
  // Then 1
  await expect(page).toHaveURL("/tags");
  await tagsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL(/\/tags$/);
});
