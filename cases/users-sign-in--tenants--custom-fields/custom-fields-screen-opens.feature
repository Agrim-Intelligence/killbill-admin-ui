@id:t_c5a50b44 @issue:unlinked
Feature: Custom Fields Screen Access
  Scenario: Custom Fields screen opens
    Given I am signed in as "admin" with the configured password
    When I open "/custom_fields"
    Then I see the heading "Custom Fields"
