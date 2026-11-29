import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const usersSignInTenantsTagsData = testData({
  "users-sign-in--tenants--tags": {
    accessTagsPageAsAdminAndVerifyContent: { username: "admin", password: credential(), kbTenantId: "Acme Test Tenant" },
  },
}, PASSWORD_VARIABLE);
