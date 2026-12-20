Feature: Login Feature

Scenario Outline: Login test with multiple users
    Given user is on the login page
    When user enters "<username>" and "<password>"
    Then user should see "<result>"

    Examples:
        | username | password | result          |
        | admin    | admin123 | success         |
        | wrong   | wrong   | error    |
  
  Scenario: Login test with DataDriven Outside
  Given user is on the login page
  When user logs in with test data