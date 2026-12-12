import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { CustomFieldsPage } from "../../pages/CustomFieldsPage.page";
import { usersSignInTenantsCustomFieldsData } from "../../data/users-sign-in--tenants--custom-fields/custom-fields-screen-opens.data";

test("Custom Fields screen opens", { tag: ["@id:t_c5a50b44", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const customFieldsPage = new CustomFieldsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsCustomFieldsData.customFieldsScreenOpens.username, usersSignInTenantsCustomFieldsData.customFieldsScreenOpens.password);
  // Step 2 opens "/custom_fields" by its address, as the approved plan says.
  await page.goto("/custom_fields");
  await tenantsPage.tenants(usersSignInTenantsCustomFieldsData.customFieldsScreenOpens.kbTenantId);
  // Step 2 opens "/custom_fields" by its address, as the approved plan says.
  await page.goto("/custom_fields");
  // Then 1
  await expect(page).toHaveURL("/custom_fields");
  await customFieldsPage.expectLoaded();
});
