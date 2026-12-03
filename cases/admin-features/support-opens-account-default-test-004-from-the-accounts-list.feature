@id:t_cc5e3689 @issue:KAN-60
Feature: Open customer account from accounts list
  Scenario: Support opens account default-test-004 from the accounts list
    Given I navigate to "https://kaui-qa-demo.up.railway.app/"
    When I sign in as the admin user with the configured password and choose the Default Test Tenant
    When I open the accounts list
    When I open the account with external key "default-test-004" from the list
    Then the account page shows "default-test-004"
