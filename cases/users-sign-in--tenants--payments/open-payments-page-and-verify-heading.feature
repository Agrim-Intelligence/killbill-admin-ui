@id:t_081ba062 @issue:unlinked
Feature: Payments Management
  Scenario: Open payments page and verify heading
    Given I am signed in as "admin" with the configured password
    When I open "/payments"
    Then I see the heading "Payments"
