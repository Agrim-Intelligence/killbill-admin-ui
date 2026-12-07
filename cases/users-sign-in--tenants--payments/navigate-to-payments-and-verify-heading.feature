@id:t_9f8c797a @issue:unlinked
Feature: Payments Page Navigation
  Scenario: Navigate to payments and verify heading
    Given I am signed in as "admin" with the configured password
    When I open "/payments"
    Then I see the heading "Payments"
