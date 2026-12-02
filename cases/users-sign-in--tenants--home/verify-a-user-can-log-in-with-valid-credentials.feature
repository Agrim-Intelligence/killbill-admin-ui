@id:t_625f4076 @issue:unlinked
Feature: User Authentication
  Scenario: Verify a user can log in with valid credentials
    Given I navigate to "https://kaui-qa-demo.up.railway.app/"
    When I enter the username "admin"
    When I enter the configured password
    When I submit the sign-in form
    When I select the organisation "Default Test Tenant"
    Then I see the heading "Get Started"
