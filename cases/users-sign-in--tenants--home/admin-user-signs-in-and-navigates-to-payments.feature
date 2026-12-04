@id:t_dd58e630 @issue:unlinked
Feature: Admin user navigates to Payments page
  Scenario: Admin user signs in and navigates to Payments
    Given I am on the "https://kaui-qa-demo.up.railway.app/" home page
    When I sign in with username "admin" and the configured password
    When I select the organisation "Default Test Tenant"
    When I open "Payments" from the top menu
    Then I should be on the "/payments" page
