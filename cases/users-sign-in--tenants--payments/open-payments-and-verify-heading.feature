@id:t_c1f6f376 @issue:unlinked
Feature: View Payments
  Scenario: Open payments and verify heading
    Given I am signed in to "https://kaui-qa-demo.up.railway.app" with username "admin" and the configured password
    When I open "/payments"
    Then I see the heading "Payments"
