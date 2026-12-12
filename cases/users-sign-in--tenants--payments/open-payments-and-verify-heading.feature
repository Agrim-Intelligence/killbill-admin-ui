@id:t_c1f6f376 @issue:unlinked
Feature: View payments page
  Scenario: Open payments and verify heading
    Given I am signed in as "admin" with the configured password
    When I open "/payments"
    Then I see the heading "Payments"
