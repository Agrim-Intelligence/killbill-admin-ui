@id:t_58a6d8f3 @issue:unlinked
Feature: View Payments Page
  Scenario: Open payments and view heading
    Given I sign in as "admin" with the configured password
    When I open "/payments"
    Then I see the heading "Payments"
