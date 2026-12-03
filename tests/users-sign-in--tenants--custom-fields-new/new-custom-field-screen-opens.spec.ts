import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { CustomFieldsNewPage } from "../../pages/CustomFieldsNewPage.page";
import { usersSignInTenantsCustomFieldsNewData } from "../../data/users-sign-in--tenants--custom-fields-new/new-custom-field-screen-opens.data";

test("New custom field screen opens", { tag: ["@id:t_931f47ec", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const customFieldsNewPage = new CustomFieldsNewPage(page);
  await usersSignInPage.signIn(usersSignInTenantsCustomFieldsNewData.newCustomFieldScreenOpens.username, usersSignInTenantsCustomFieldsNewData.newCustomFieldScreenOpens.password);
  await tenantsPage.tenants(usersSignInTenantsCustomFieldsNewData.newCustomFieldScreenOpens.kbTenantId);
  // Step 2 opens "/custom_fields/new" by its address, as the approved plan says.
  await page.goto("/custom_fields/new");
  await customFieldsNewPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL("/custom_fields/new");
});
