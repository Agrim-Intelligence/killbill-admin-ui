@id:t_56d907a1 @issue:unlinked
Feature: Kaui root screen loads
  Scenario: Kaui root screen loads
    When I open the root URL (/) in a browser
    When I wait for the page to finish loading and look at the page content and title
    Then The root screen, titled Kaui, loads and shows content (including a form) without an error page
