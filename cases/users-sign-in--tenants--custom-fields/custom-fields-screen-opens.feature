@id:t_c5a50b44 @issue:unlinked
Feature: Custom Fields Screen Navigation
  Scenario: Custom Fields screen opens
    Given the user is signed in to Kaui with username "admin" and the configured password
    When the user opens "/custom_fields"
    Then I see the heading "Custom Fields"
