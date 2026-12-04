import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { AdminAllowedUsersPage } from "../../pages/AdminAllowedUsersPage.page";
import { usersSignInTenantsAdminAllowedUsersData } from "../../data/users-sign-in--tenants--admin-allowed-users/admin-sees-their-user-in-the-allowed-users-list.data";

test("Admin sees their user in the Allowed Users list", { tag: ["@id:t_f4e0b092", "@feature:admin-features", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const adminAllowedUsersPage = new AdminAllowedUsersPage(page);
  await usersSignInPage.signIn(usersSignInTenantsAdminAllowedUsersData.adminSeesTheirUserInTheAllowedUsersList.username, usersSignInTenantsAdminAllowedUsersData.adminSeesTheirUserInTheAllowedUsersList.password);
  await tenantsPage.tenants(usersSignInTenantsAdminAllowedUsersData.adminSeesTheirUserInTheAllowedUsersList.kbTenantId);
  await page.goto("/admin_allowed_users");
  await expect(page).toHaveURL("/admin_allowed_users");
  await adminAllowedUsersPage.expectLoaded2(usersSignInTenantsAdminAllowedUsersData.adminSeesTheirUserInTheAllowedUsersList.username);
  // Then 1
  await expect(page).toHaveURL(/\/admin_allowed_users/);
});
