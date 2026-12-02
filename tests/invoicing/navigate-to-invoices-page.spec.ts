import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { HomePage } from "../../pages/HomePage.page";
import { InvoicesPage } from "../../pages/InvoicesPage.page";
import { invoicesPageAccessData } from "../../data/invoices-page-access/navigate-to-invoices-page.data";

test("Navigate to Invoices page", { tag: ["@id:t_08b38a03", "@feature:invoicing"], annotation: [{ type: "issue", description: "unlinked" }, { type: "side-effects", description: "tagged" }] }, async ({ page }) => {
  await page.goto("/");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const homePage = new HomePage(page);
  const invoicesPage = new InvoicesPage(page);
  await usersSignInPage.signIn(invoicesPageAccessData.navigateToInvoicesPage.username, invoicesPageAccessData.navigateToInvoicesPage.password);
  await tenantsPage.tenants(invoicesPageAccessData.navigateToInvoicesPage.kbTenantId);
  await homePage.invoicesViewAll();
  // Then 1
  await expect(page).toHaveURL("/invoices");
  await invoicesPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL(/\/invoices$/);
});
