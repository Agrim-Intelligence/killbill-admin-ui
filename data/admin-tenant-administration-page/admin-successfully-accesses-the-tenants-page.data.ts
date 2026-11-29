import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const adminTenantAdministrationPageData = testData({
  "admin-tenant-administration-page": {
    adminSuccessfullyAccessesTheTenantsPage: { username: "admin", password: credential() },
  },
}, PASSWORD_VARIABLE);
