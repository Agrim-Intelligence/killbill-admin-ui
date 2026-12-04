@id:t_e98a805c @issue:KAN-62
Feature: Open customer account from accounts list
  Scenario: Support can open account default-test-003 from the accounts list
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    When I sign in as "admin" with the configured password
    When I open the Accounts page at "/accounts"
    When in the company "Default Test Tenant", I open the account with external key "default-test-003"
    Then the account page shows the name "Default Test 003"
