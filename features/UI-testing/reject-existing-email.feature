Feature: Reject registration with an existing email
  As a returning user
  I want the signup form to reject my registered email
  So that duplicate accounts are not created

  Scenario: Signup with an already registered email
    Given a temporary test account is registered
    Given the Automation Exercise home page is open
    When I open the signup and login page
    Then I see the new user signup form
    When I submit a new name with the temporary account email
    Then I see the existing email error
