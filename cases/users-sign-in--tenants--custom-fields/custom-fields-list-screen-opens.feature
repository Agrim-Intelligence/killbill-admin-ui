@id:t_2759a693 @issue:unlinked
Feature: View custom fields list screen
  Scenario: Custom fields list screen opens
    Given I am signed in as "admin" with the configured password
    When I open "/custom_fields"
    Then I see the heading "Custom Fields"
