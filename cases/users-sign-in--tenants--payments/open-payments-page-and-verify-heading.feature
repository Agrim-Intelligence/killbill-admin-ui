@id:t_081ba062 @issue:unlinked
Feature: View Payments Page
  Scenario: Open payments page and verify heading
    Given I navigate to "https://kaui-qa-demo.up.railway.app/"
    When I sign in with username "admin" and the configured password
    When I select organisation "Default Test Tenant"
    When I open "/payments"
    Then I see the heading "Payments"
