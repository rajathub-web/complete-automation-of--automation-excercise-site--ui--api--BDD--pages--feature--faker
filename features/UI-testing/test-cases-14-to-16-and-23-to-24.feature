Feature: Complete checkout and verify order details

  Background:
    Given I am on the Automation Exercise home page

  @TC-14 @checkout @regression
  Scenario: Register during checkout and place an order
    When I open the Products page
    And I add product "1" to the cart
    And I open the cart from the add-to-cart dialog
    And I proceed to checkout
    Then the guest checkout prompt is displayed
    When I choose registration from the guest checkout prompt
    And I create a new customer account
    Then I am logged in as the new customer
    When I complete checkout and pay for the order
    Then the order confirmation is displayed
    When I delete the temporary customer account
    Then the account deletion confirmation is displayed

  @TC-15 @checkout @regression
  Scenario: Register before checkout and place an order
    When I open signup and login
    And I create a new customer account
    Then I am logged in as the new customer
    When I open the Products page
    And I add product "1" to the cart
    And I open the cart from the add-to-cart dialog
    And I complete checkout and pay for the order
    Then the order confirmation is displayed
    When I delete the temporary customer account
    Then the account deletion confirmation is displayed

  @TC-16 @checkout @login @regression
  Scenario: Log in before checkout and place an order
    When I open signup and login
    And I create a new customer account
    Then I am logged in as the new customer
    When I log out and log back in with the new customer account
    And I open the Products page
    And I add product "1" to the cart
    And I open the cart from the add-to-cart dialog
    And I complete checkout and pay for the order
    Then the order confirmation is displayed
    When I delete the temporary customer account
    Then the account deletion confirmation is displayed

  @TC-23 @checkout @address @regression
  Scenario: Verify delivery and billing addresses at checkout
    When I open signup and login
    And I create a new customer account
    Then I am logged in as the new customer
    When I open the Products page
    And I add product "1" to the cart
    And I open the cart from the add-to-cart dialog
    And I proceed to checkout
    Then the checkout addresses match the new customer details
    When I delete the temporary customer account
    Then the account deletion confirmation is displayed

  @TC-24 @checkout @invoice @regression
  Scenario: Download an invoice after placing an order
    When I open the Products page
    And I add product "1" to the cart
    And I open the cart from the add-to-cart dialog
    And I proceed to checkout
    Then the guest checkout prompt is displayed
    When I choose registration from the guest checkout prompt
    And I create a new customer account
    Then I am logged in as the new customer
    When I complete checkout and pay for the order
    Then the order confirmation is displayed
    When I download the invoice and continue
    And I delete the temporary customer account
    Then the account deletion confirmation is displayed
