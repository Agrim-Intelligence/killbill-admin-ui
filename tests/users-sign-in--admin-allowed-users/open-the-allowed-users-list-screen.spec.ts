import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { AdminAllowedUsersPage } from "../../pages/AdminAllowedUsersPage.page";
import { usersSignInAdminAllowedUsersData } from "../../data/users-sign-in--admin-allowed-users/open-the-allowed-users-list-screen.data";

test("Open the allowed users list screen", { tag: ["@id:t_be675a37", "@feature:allowed-users-4-0", "@needs-feature", "@when:currency == USD"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const adminAllowedUsersPage = new AdminAllowedUsersPage(page);
  await usersSignInPage.signIn(usersSignInAdminAllowedUsersData.openTheAllowedUsersListScreen.username, usersSignInAdminAllowedUsersData.openTheAllowedUsersListScreen.password);
  await page.goto("/admin_allowed_users");
  // Then 1
  await expect(page).toHaveTitle("Kaui");
  // Then 2
  await adminAllowedUsersPage.expectLoaded();
  await expect(page).toHaveURL(/\/admin_allowed_users/);
});
