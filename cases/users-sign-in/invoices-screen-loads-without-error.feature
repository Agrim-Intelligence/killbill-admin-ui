@id:t_411a1a6e @issue:unlinked
Feature: Invoices screen loads for the default role
  Scenario: Invoices screen loads without error
    Given I am signed in as "admin" with the configured password
    When I navigate to "/invoices"
    Then the page title should be "Kaui"
