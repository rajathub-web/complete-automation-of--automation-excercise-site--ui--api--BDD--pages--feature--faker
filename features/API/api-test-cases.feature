@api
Feature: Automation Exercise API

  @API-01 @products @regression
  Scenario: Get all products
    When I request all products
    Then the API response code is 200
    And each product has an id, name, price, and brand

  @API-02 @products @regression
  Scenario: Reject POST to the products list
    When I submit POST to the products list
    Then the API response code is 405
    And the API response message is "This request method is not supported."

  @API-03 @brands @regression
  Scenario: Get all brands
    When I request all brands
    Then the API response code is 200
    And each brand has an id and name

  @API-04 @brands @regression
  Scenario: Reject PUT to the brands list
    When I submit PUT to the brands list
    Then the API response code is 405
    And the API response message is "This request method is not supported."

  @API-05 @search @regression
  Scenario: Search products with a search term
    When I search products for "top"
    Then the API response code is 200
    And each product has an id, name, price, and brand

  @API-06 @search @regression
  Scenario: Reject product search without a search term
    When I search products without a search term
    Then the API response code is 400
    And the API response message is "Bad request, search_product parameter is missing in POST request."

  @API-07 @login @regression
  Scenario: Verify login with valid credentials
    Given I have a temporary API account
    When I verify login with the temporary API account
    Then the API response code is 200
    And the API response message is "User exists!"

  @API-08 @login @regression
  Scenario: Reject login verification without an email
    When I verify login without an email
    Then the API response code is 400
    And the API response message is "Bad request, email or password parameter is missing in POST request."

  @API-09 @login @regression
  Scenario: Reject DELETE to login verification
    When I submit DELETE to login verification
    Then the API response code is 405
    And the API response message is "This request method is not supported."

  @API-10 @login @regression
  Scenario: Verify login with invalid credentials
    When I verify login with invalid credentials
    Then the API response code is 404
    And the API response message is "User not found!"

  @API-11 @account @regression
  Scenario: Create a user account
    Given I have a temporary API account
    Then the API response code is 201
    And the API response message is "User created!"
    And the API account details match the generated account

  @API-12 @account @regression
  Scenario: Delete a user account
    Given I have a temporary API account
    When I delete the temporary API account
    Then the API response code is 200
    And the API response message is "Account deleted!"
    When I verify the deleted API account is rejected by login
    Then the API response code is 404
    And the API response message is "User not found!"

  @API-13 @account @regression
  Scenario: Update a user account
    Given I have a temporary API account
    When I update the temporary API account
    Then the API response code is 200
    And the API response message is "User updated!"
    And the updated API account details are persisted

  @API-14 @account @regression
  Scenario: Get user details by email
    Given I have a temporary API account
    When I request user details for the temporary API account
    Then the API response code is 200
    And the response user details match the temporary API account
