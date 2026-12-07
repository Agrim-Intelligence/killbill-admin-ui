@id:t_35cf2281 @issue:KAN-64
Feature: Open customer account from accounts list
  Scenario: Support user opens account default-test-003 from the accounts list
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    When I sign in as admin with the configured password
    When I open the Accounts page at "/accounts"
    When in the company "Default Test Tenant", I open the account with external key "default-test-003"
    Then The account page shows the name 'Default Test 003'
