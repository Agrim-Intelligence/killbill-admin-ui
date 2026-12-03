import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const viewInvoicesListData = testData({
  "view-invoices-list": {
    supportCanOpenTheInvoicesPage: { username: "admin", password: credential(), kbTenantId: "Default Test Tenant" },
  },
}, PASSWORD_VARIABLE);
