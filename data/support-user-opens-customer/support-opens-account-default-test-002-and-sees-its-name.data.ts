import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const supportUserOpensCustomerData = testData({
  "support-user-opens-customer": {
    supportOpensAccountDefaultTest002AndSeesItsName: { username: "admin", password: credential(), kbTenantId: "Default Test Tenant", namedRecord: "default-test-002", expected1: "Default Test 002" },
  },
}, PASSWORD_VARIABLE);
