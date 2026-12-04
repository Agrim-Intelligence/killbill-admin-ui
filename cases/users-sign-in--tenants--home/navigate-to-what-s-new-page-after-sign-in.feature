@id:t_13f52a7d @issue:unlinked
Feature: Admin navigation to What's new page
  Scenario: Navigate to What's new page after sign in
    Given the user navigates to "https://kaui-qa-demo.up.railway.app/"
    When the user signs in with username "admin" and the configured password
    When the user selects organisation "Default Test Tenant"
    When the user opens "What's new" from the menu
    Then the page address contains "/release-notes"
