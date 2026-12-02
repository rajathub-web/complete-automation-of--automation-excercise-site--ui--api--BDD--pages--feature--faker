Feature: Contact, navigate, and search the storefront

  Background:
    Given I am on the Automation Exercise home page

  @TC-06 @contact-us @regression
  Scenario: Submit the Contact Us form with an attachment
    When I open the Contact Us page
    And I submit a valid contact form with an attachment
    Then the contact form submission is successful
    When I return to the home page
    Then the home page is visible

  @TC-07 @navigation @regression
  Scenario: Open the Test Cases page
    When I open the Test Cases page
    Then the Test Cases page is displayed

  @TC-08 @catalog @regression
  Scenario: View all products and a product detail page
    When I open the Products page
    Then all products are displayed
    When I open the first product in the catalog
    Then product details are displayed

  @TC-09 @search @regression
  Scenario: Search for a product
    When I open the Products page
    Then all products are displayed
    When I search for "Blue Top"
    Then matching products are displayed

  @TC-10 @subscription @regression
  Scenario: Subscribe from the home page
    When I subscribe from the home page

  @TC-11 @subscription @regression
  Scenario: Subscribe from the Cart page
    When I open the Cart page
    Then the cart subscription form is visible
    When I subscribe from the Cart page
