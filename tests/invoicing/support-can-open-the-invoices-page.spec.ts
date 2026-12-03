import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { InvoicesPage } from "../../pages/InvoicesPage.page";
import { viewInvoicesListData } from "../../data/view-invoices-list/support-can-open-the-invoices-page.data";

test("Support can open the Invoices page", { tag: ["@id:t_a3dd5f57", "@feature:invoicing"], annotation: [{ type: "issue", description: "KAN-49" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const invoicesPage = new InvoicesPage(page);
  await usersSignInPage.signIn(viewInvoicesListData.supportCanOpenTheInvoicesPage.username, viewInvoicesListData.supportCanOpenTheInvoicesPage.password);
  await tenantsPage.tenants(viewInvoicesListData.supportCanOpenTheInvoicesPage.kbTenantId);
  // Step 3 opens "/invoices" by its address, as the approved plan says.
  await page.goto("/invoices");
  await invoicesPage.expectLoaded();
  // Then 1
  await expect(page).toHaveURL("/invoices");
});
