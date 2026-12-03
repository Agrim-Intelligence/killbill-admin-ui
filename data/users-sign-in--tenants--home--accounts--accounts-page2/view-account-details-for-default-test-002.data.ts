import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const usersSignInTenantsHomeAccountsAccountsPage2Data = testData({
  "users-sign-in--tenants--home--accounts--accounts-page2": {
    viewAccountDetailsForDefaultTest002: { username: "admin", password: credential(), kbTenantId: "Default Test Tenant", namedRecord: "default-test-002", expected1: "Default Test 002" },
  },
}, PASSWORD_VARIABLE);
