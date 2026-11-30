import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const usersSignInTenantsHomePage4AdminAllowedUsersData = testData({
  "users-sign-in--tenants--home-page4--admin-allowed-users": {
    adminViewsTheirUserInTheAllowedUsersList: { username: "admin", password: credential(), kbTenantId: "Acme Test Tenant" },
  },
}, PASSWORD_VARIABLE);
