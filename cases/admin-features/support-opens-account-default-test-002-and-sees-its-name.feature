@id:t_b0e7fdd7 @issue:KAN-55
Feature: Support user opens customer account
  Scenario: Support opens account default-test-002 and sees its name
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    When I sign in as "admin" with the configured password
    When I open the Accounts page at "/accounts"
    When I open the account with external key "default-test-002"
    Then The account page shows the name "Default Test 002"
