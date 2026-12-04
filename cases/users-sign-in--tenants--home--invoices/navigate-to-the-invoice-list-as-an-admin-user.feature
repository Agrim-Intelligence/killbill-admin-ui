@id:t_bff6be3b @issue:unlinked
Feature: Invoices Navigation
  Scenario: Navigate to the Invoice List as an admin user
    Given the user navigates to "https://kaui-qa-demo.up.railway.app/"
    When the user signs in with username "admin" and the configured password
    When the user chooses the tenant "Default Test Tenant"
    When the user clicks "View All" on the "Invoices" card
    Then the page address ends with "/invoices"
    Then the heading "Invoice List" is shown
