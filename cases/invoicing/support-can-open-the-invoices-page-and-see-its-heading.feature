@id:t_1aec7a20 @issue:KAN-56
Feature: Support Invoices List
  Scenario: Support can open the Invoices page and see its heading
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    When I sign in as "admin" with the configured password
    When I open the Invoices page at "/invoices"
    Then I see the heading "Invoice List"
