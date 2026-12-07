@id:t_c5a50b44 @issue:unlinked
Feature: Custom Fields Screen Navigation
  Scenario: Custom Fields screen opens
    Given I sign in as "admin" with the configured password
    When I open the custom fields screen at "/custom_fields"
    Then I see the heading "Custom Fields"
