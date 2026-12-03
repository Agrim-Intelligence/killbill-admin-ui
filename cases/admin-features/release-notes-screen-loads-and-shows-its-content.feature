@id:t_1e05546a @issue:unlinked
Feature: Release notes screen loading and content display
  Scenario: Release notes screen loads and shows its content
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    When I sign in as "admin" with the configured password
    When I choose the company "Default Test Tenant"
    When I open the page at "/release-notes"
    Then I see the heading "What's new"
