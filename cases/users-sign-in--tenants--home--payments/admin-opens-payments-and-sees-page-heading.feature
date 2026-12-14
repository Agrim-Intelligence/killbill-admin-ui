@id:t_6ca3bb97 @issue:unlinked
Feature: Admin Access to Payments
  Scenario: Admin opens Payments and sees page heading
    Given I navigate to "https://kaui-qa-demo.up.railway.app"
    When I sign in as "admin" with the configured password
    When I choose the tenant "Default Test Tenant"
    When I open "Payments" from the menu
    Then I see the heading "Payments"
