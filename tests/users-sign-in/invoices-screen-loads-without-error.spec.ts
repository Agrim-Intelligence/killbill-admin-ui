import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { usersSignInData } from "../../data/users-sign-in/invoices-screen-loads-without-error.data";

test("Invoices screen loads without error", { tag: ["@id:t_411a1a6e", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  await usersSignInPage.signIn(usersSignInData.invoicesScreenLoadsWithoutError.username, usersSignInData.invoicesScreenLoadsWithoutError.password);
  // Step 2 opens "/invoices" by its address, as the approved plan says.
  await page.goto("/invoices");
  // Then 1
  await expect(page).toHaveTitle("Kaui");
});
