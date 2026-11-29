import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const adminAccessToPaymentsData = testData({
  "admin-access-to-payments": {
    adminNavigatesToPaymentsPage: { username: "admin", password: credential() },
  },
}, PASSWORD_VARIABLE);
