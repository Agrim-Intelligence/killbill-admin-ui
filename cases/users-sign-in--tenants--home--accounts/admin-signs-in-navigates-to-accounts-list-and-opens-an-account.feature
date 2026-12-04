@id:t_e2036229 @issue:unlinked
Feature: Admin user account management
  Scenario: Admin signs in, navigates to accounts list, and opens an account
    Given I am on the "https://kaui-qa-demo.up.railway.app/" homepage
    When I sign in with username "admin" and the configured password
    When I pick the organisation "Default Test Tenant"
    When I open the "Accounts" list from the top menu
    Then I should be on the page with address "/accounts"
    When I open the first account in the list
    Then I should be on a page with an address that starts with "/accounts/"
