import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { AdminTenantsPage } from "../../pages/AdminTenantsPage.page";
import { adminTenantAdministrationPageData } from "../../data/admin-tenant-administration-page/admin-successfully-accesses-the-tenants-page.data";

test("Admin successfully accesses the Tenants page", { tag: ["@id:t_6d221b3d", "@feature:admin-features"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const adminTenantsPage = new AdminTenantsPage(page);
  await usersSignInPage.signIn(adminTenantAdministrationPageData.adminSuccessfullyAccessesTheTenantsPage.username, adminTenantAdministrationPageData.adminSuccessfullyAccessesTheTenantsPage.password);
  await page.goto("/admin_tenants");
  await adminTenantsPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL("/admin_tenants");
  // Then 1
  await expect(page).toHaveURL(/\/admin_tenants/);
});
