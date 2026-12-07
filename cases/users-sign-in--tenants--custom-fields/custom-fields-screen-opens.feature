@id:t_c5a50b44 @issue:unlinked
Feature: Custom Fields Screen Access
  Scenario: Custom Fields screen opens
    Given I am signed in to Kaui with username "admin" and the configured password
    When I open the custom fields screen at "/custom_fields"
    Then I see the heading "Custom Fields"
