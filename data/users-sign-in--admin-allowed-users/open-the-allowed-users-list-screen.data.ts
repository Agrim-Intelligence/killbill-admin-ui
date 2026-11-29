import { credential, handOffId, recordIdFromUrl, recordRoute, restorePasswordWith, rowData, testData, withheld } from "../_omega.data";
const PASSWORD_VARIABLE = "TARGET_APP_PASSWORD";

export const usersSignInAdminAllowedUsersData = testData({
  "users-sign-in--admin-allowed-users": {
    openTheAllowedUsersListScreen: { username: "admin", password: credential() },
  },
}, PASSWORD_VARIABLE);
