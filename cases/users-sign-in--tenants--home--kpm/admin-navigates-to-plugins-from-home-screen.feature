@id:t_d1f39000 @issue:unlinked
Feature: Admin plugin navigation
  Scenario: Admin navigates to plugins from home screen
    Given I navigate to "https://kaui-qa-demo.up.railway.app/"
    When I sign in with username "admin" and the configured password
    When I choose tenant "Default Test Tenant"
    When I open plugins from the home screen
    Then I see the heading "Plugin Manager"
