import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { CustomFieldsPage } from "../../pages/CustomFieldsPage.page";
import { usersSignInTenantsCustomFieldsData } from "../../data/users-sign-in--tenants--custom-fields/custom-fields-list-screen-opens.data";

test("Custom fields list screen opens", { tag: ["@id:t_2759a693", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const customFieldsPage = new CustomFieldsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsCustomFieldsData.customFieldsListScreenOpens.username, usersSignInTenantsCustomFieldsData.customFieldsListScreenOpens.password);
  // Step 2 opens "/custom_fields" by its address, as the approved plan says.
  await page.goto("/custom_fields");
  await tenantsPage.tenants(usersSignInTenantsCustomFieldsData.customFieldsListScreenOpens.kbTenantId);
  // Step 2 opens "/custom_fields" by its address, as the approved plan says.
  await page.goto("/custom_fields");
  await expect(page).toHaveURL("/custom_fields");
  await customFieldsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL(/\/custom_fields/);
});
