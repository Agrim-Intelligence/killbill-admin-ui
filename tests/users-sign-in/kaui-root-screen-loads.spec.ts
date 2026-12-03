import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";

test("Kaui root screen loads", { tag: ["@id:t_56d907a1", "@feature:core", "@needs-feature", "@proposal", "@expected:observed"], annotation: [{ type: "issue", description: "unlinked" }, { type: "proposal", description: "e5dddf9c-6dfc-421e-b98a-34227e56ebb6" }, { type: "expected", description: "1:observed" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  // expect: 2
  // Then 1
  await expect(page).toHaveTitle("Kaui");
  await usersSignInPage.expectLoaded();
  // Then 1
  await expect(page).toHaveTitle("Kaui");
  await expect(page).toHaveURL(/\/users\/sign_in/);
});
