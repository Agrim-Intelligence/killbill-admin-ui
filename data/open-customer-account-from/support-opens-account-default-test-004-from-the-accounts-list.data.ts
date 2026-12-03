import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const openCustomerAccountFromData = testData({
  "open-customer-account-from": {
    supportOpensAccountDefaultTest004FromTheAccountsList: { username: "admin", password: credential(), kbTenantId: "Default Test Tenant", namedRecord: "default-test-004" },
  },
}, PASSWORD_VARIABLE);
