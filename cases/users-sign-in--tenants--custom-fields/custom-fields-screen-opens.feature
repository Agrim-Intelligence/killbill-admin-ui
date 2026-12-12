@id:t_51ce8487 @issue:unlinked
Feature: Custom Fields Screen Navigation
  Scenario: Custom fields screen opens
    Given I am signed in as "admin" with the configured password
    When I open the custom fields screen at "/custom_fields"
    Then I see the heading "Custom Fields"
