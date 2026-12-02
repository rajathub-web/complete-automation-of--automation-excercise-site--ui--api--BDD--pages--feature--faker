Feature: Scroll between the top and bottom of the home page

  Background:
    Given I am on the Automation Exercise home page

  @TC-25 @scroll @regression
  Scenario: Scroll to the top using the arrow button
    When I scroll to the bottom of the home page
    Then the Subscription section is in view
    When I scroll to the top using the arrow button
    Then the home page hero is in view

  @TC-26 @scroll @regression
  Scenario: Scroll to the top without using the arrow button
    When I scroll to the bottom of the home page
    Then the Subscription section is in view
    When I scroll to the top without using the arrow button
    Then the home page hero is in view
