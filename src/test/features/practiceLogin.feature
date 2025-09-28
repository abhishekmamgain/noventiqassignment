Feature: Practice Test Automation Login Page
  As a user visiting the practice test automation login page
  I want to be able to login with valid credentials
  So that I can access the secured content

  Background:
    Given I navigate to the practice test automation login page

  @positive @loginSuccess
  Scenario: Successful login with valid credentials
    When I enter valid username and password
    And I click the submit button
    Then I should be redirected to the success page
    And I should see "Logged In Successfully" message

  @positive @loginSuccess
  Scenario: Successful login with valid credentials - verify page elements
    When I enter valid username and password
    And I click the submit button
    Then I should be redirected to the success page
    And I should see the logout button
    And I should see the success message with correct text

  @positive @loginSuccess
  Scenario: Successful login with valid credentials - verify URL
    When I enter valid username and password
    And I click the submit button
    Then the URL should contain "logged-in-successfully"
    And I should see "Logged In Successfully" message

  @positive @loginSuccess
  Scenario: Successful login with valid credentials - verify page title
    When I enter valid username and password
    And I click the submit button
    Then I should be redirected to the success page
    And the page title should be appropriate for logged in state

  @positive @loginSuccess
  Scenario: Successful login with valid credentials - complete flow
    When I enter valid username and password
    And I click the submit button
    Then I should be redirected to the success page
    And I should see "Logged In Successfully" message
    And I should be able to logout successfully

  @negative @loginFailure
  Scenario: Failed login with invalid password
    When I enter username "student" and password "wrongpassword"
    And I click the submit button
    Then I should remain on the login page
    And I should see error message "Your password is invalid!"

  @negative @loginFailure
  Scenario: Failed login with invalid username
    When I enter username "wronguser" and password "Password123"
    And I click the submit button
    Then I should remain on the login page
    And I should see error message "Your username is invalid!"

  @negative @loginFailure
  Scenario: Failed login with invalid username and password
    When I enter username "wronguser" and password "wrongpassword"
    And I click the submit button
    Then I should remain on the login page
    And I should see error message "Your username is invalid!"

  @negative @loginFailure
  Scenario: Failed login with empty username
    When I enter username "" and password "Password123"
    And I click the submit button
    Then I should remain on the login page
    And I should see error message "Your username is invalid!"

  @negative @loginFailure
  Scenario: Failed login with empty password
    When I enter username "student" and password ""
    And I click the submit button
    Then I should remain on the login page
    And I should see error message "Your password is invalid!"

