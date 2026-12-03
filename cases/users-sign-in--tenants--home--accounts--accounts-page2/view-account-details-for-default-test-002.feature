@id:t_ce2057fe @issue:unlinked
Feature: View account details
  Scenario: View account details for default-test-002
    Given I navigate to "https://kaui-qa-demo.up.railway.app/"
    When I sign in as "admin" with the configured password
    When I choose "Default Test Tenant"
    When I open the Accounts list
    When I open the account with external key "default-test-002"
    Then the account page shows the name "Default Test 002"
