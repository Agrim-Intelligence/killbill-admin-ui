import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const adminAccessToCustomData = testData({
  "admin-access-to-custom": {
    adminNavigatesToCustomFieldsPage: { username: "admin", password: credential(), kbTenantId: "Default Test Tenant" },
  },
}, PASSWORD_VARIABLE);
