import { test, expect } from "@playwright/test";
import { UsersSignInPage } from "../../pages/UsersSignInPage.page";
import { TenantsPage } from "../../pages/TenantsPage.page";
import { InvoicesPage } from "../../pages/InvoicesPage.page";
import { supportInvoicesListData } from "../../data/support-invoices-list/support-can-open-the-invoices-page-and-see-its-heading.data";

test("Support can open the Invoices page and see its heading", { tag: ["@id:t_1aec7a20", "@feature:invoicing"], annotation: [{ type: "issue", description: "KAN-56" }, { type: "side-effects", description: "none" }] }, async ({ page }) => {
  await page.goto("/users/sign_in");
  const usersSignInPage = new UsersSignInPage(page);
  const tenantsPage = new TenantsPage(page);
  const invoicesPage = new InvoicesPage(page);
  await usersSignInPage.signIn(supportInvoicesListData.supportCanOpenTheInvoicesPageAndSeeItsHeading.username, supportInvoicesListData.supportCanOpenTheInvoicesPageAndSeeItsHeading.password);
  await tenantsPage.tenants(supportInvoicesListData.supportCanOpenTheInvoicesPageAndSeeItsHeading.kbTenantId);
  // Step 3 opens "/invoices" by its address, as the approved plan says.
  await page.goto("/invoices");
  await invoicesPage.expectLoaded();
  await expect(page).toHaveURL(/\/invoices/);
});
