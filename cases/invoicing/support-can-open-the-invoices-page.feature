@id:t_a3dd5f57 @issue:KAN-49
Feature: View Invoices List
  Scenario: Support can open the Invoices page
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    When I sign in with username "admin" and the configured password
    When I navigate to "/invoices"
    Then I see the heading "Invoice List"
