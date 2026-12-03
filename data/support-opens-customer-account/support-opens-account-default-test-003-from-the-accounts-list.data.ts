import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const supportOpensCustomerAccountData = testData({
  "support-opens-customer-account": {
    supportOpensAccountDefaultTest003FromTheAccountsList: { username: "admin", password: credential(), kbTenantId: "Default Test Tenant", namedRecord: "default-test-003", expected1: "Default Test 003" },
  },
}, PASSWORD_VARIABLE);
