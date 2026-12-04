import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { CustomFieldsPage } from "../../pages/CustomFieldsPage.page";
import { adminAccessToCustomData } from "../../data/admin-access-to-custom/admin-navigates-to-custom-fields-page.data";

test("Admin navigates to Custom Fields page", { tag: ["@id:t_6de3a89d", "@feature:admin-features"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const customFieldsPage = new CustomFieldsPage(page);
  await usersSignInPage.signIn(adminAccessToCustomData.adminNavigatesToCustomFieldsPage.username, adminAccessToCustomData.adminNavigatesToCustomFieldsPage.password);
  await tenantsPage.tenants(adminAccessToCustomData.adminNavigatesToCustomFieldsPage.kbTenantId);
  await page.goto("/custom_fields");
  await customFieldsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL("/custom_fields");
  await customFieldsPage.expectLoaded2();
  // Then 1
  await expect(page).toHaveURL(/\/custom_fields/);
});
