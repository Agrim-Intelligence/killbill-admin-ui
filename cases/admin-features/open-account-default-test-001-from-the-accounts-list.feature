@id:t_124c48c8 @issue:KAN-47
Feature: Support can open the test account default-test-001 from the accounts list
  Scenario: Open account default-test-001 from the accounts list
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    When I sign in as "admin" with the configured password
    When I open the Accounts page at "/accounts"
    When I open the account with external key "default-test-001"
    Then the account page shows the name "Default Test 001"
