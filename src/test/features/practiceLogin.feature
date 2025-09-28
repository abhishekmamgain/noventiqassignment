Feature: Practice Test Automation Login Page
  As a user visiting the practice test automation login page
  I want to be able to login with valid credentials
  So that I can access the secured content

  @positive @loginSuccess
  Scenario: Successful login with valid credentials
    Given I navigate to the practice test automation login page
    When I enter valid username and password
    And I click the submit button
    Then I should see "Logged In Successfully" message

