@id:t_081ba062 @issue:unlinked
Feature: Payments Navigation
  Scenario: Open payments page and verify heading
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    Given I sign in with username "admin" and the configured password
    When I open "/payments"
    Then I see the heading "Payments"
