@id:t_081ba062 @issue:unlinked
Feature: View Payments Page
  Scenario: Open payments page and verify heading
    Given I am signed in as "admin" with the configured password
    When I navigate to "/payments"
    Then I see the heading "Payments"
