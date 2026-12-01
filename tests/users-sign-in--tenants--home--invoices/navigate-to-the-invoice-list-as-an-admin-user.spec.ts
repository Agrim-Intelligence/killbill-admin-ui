import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { InvoicesPage } from "../../pages/InvoicesPage.page";
import { usersSignInTenantsHomeInvoicesData } from "../../data/users-sign-in--tenants--home--invoices/navigate-to-the-invoice-list-as-an-admin-user.data";

test("Navigate to the Invoice List as an admin user", { tag: ["@id:t_bff6be3b", "@feature:core", "@needs-feature"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const invoicesPage = new InvoicesPage(page);
  await usersSignInPage.signIn(usersSignInTenantsHomeInvoicesData.navigateToTheInvoiceListAsAnAdminUser.username, usersSignInTenantsHomeInvoicesData.navigateToTheInvoiceListAsAnAdminUser.password);
  await tenantsPage.tenants(usersSignInTenantsHomeInvoicesData.navigateToTheInvoiceListAsAnAdminUser.kbTenantId);
  await homePage.invoicesViewAll();
  // Then 1
  await expect(page).toHaveURL("/invoices");
  await invoicesPage.expectLoaded();
});
