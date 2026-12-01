import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { usersSignInTenantsData } from "../../data/users-sign-in--tenants/the-kpm-screen-loads.data";

test("The /kpm screen loads", { tag: ["@id:t_06bd3fce", "@feature:core", "@needs-feature", "@proposal", "@expected:observed"], annotation: [{ type: "issue", description: "unlinked" }, { type: "proposal", description: "8fabf129-6eb3-4b30-8be2-9c9d20e05d08" }, { type: "expected", description: "1:observed" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  await usersSignInPage.signIn(usersSignInTenantsData.theKpmScreenLoads.username, usersSignInTenantsData.theKpmScreenLoads.password);
  // Step 1 opens "/kpm" by its address, as the approved plan says.
  await page.goto("/kpm");
  // Then 1
  await expect(page).toHaveTitle("Kaui");
  // Step 1 opens "/kpm" by its address, as the approved plan says.
  await page.goto("/kpm");
  await tenantsPage.tenants(usersSignInTenantsData.theKpmScreenLoads.kbTenantId);
  // Step 1 opens "/kpm" by its address, as the approved plan says.
  await page.goto("/kpm");
  // expect: 1
  // Then 1
  await expect(page).toHaveTitle("Kaui");
  // Then 1
  await expect(page).toHaveURL("/kpm");
  // Then 1
  await expect(page).toHaveTitle("Kaui");
});
