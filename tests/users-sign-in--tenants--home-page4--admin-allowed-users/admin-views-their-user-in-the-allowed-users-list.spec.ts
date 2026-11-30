import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage4 } from "../../pages/HomePage4.page";
import { AdminAllowedUsersPage } from "../../pages/AdminAllowedUsersPage.page";
import { usersSignInTenantsHomePage4AdminAllowedUsersData } from "../../data/users-sign-in--tenants--home-page4--admin-allowed-users/admin-views-their-user-in-the-allowed-users-list.data";

test("Admin views their user in the Allowed Users list", { tag: ["@id:t_bd936c45", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "KAN-6" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage4 = new HomePage4(page);
  const adminAllowedUsersPage = new AdminAllowedUsersPage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomePage4AdminAllowedUsersData.adminViewsTheirUserInTheAllowedUsersList.username, usersSignInTenantsHomePage4AdminAllowedUsersData.adminViewsTheirUserInTheAllowedUsersList.password);
  await tenantsPage.save(usersSignInTenantsHomePage4AdminAllowedUsersData.adminViewsTheirUserInTheAllowedUsersList.kbTenantId);
  await homePage4.usersManageUsersInKaui();
  await expect(page).toHaveURL("/admin_allowed_users");
  await adminAllowedUsersPage.expectLoaded(usersSignInTenantsHomePage4AdminAllowedUsersData.adminViewsTheirUserInTheAllowedUsersList.username);
  await expect(page).toHaveURL(/\/admin_allowed_users/);
});
