@id:t_931f47ec @issue:unlinked
Feature: New Custom Field Screen
  Scenario: New custom field screen opens
    Given I am signed in as "admin" with the configured password
    When I open "/custom_fields/new"
    Then I see the button "Save Field"
