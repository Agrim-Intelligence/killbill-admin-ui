@id:t_475d10ab @issue:unlinked
Feature: Payments Screen Zone Navigation
  Scenario: Admin user accesses the Payments screen zone
    Given the user opens "https://kaui-qa-demo.up.railway.app/"
    When the user signs in with username "admin" and the configured password
    When the user chooses the "Default Test Tenant"
    When the user clicks "Payments" in the top menu
    Then the page address contains "/payments"
