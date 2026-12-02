Feature: Browse products and manage the shopping cart

  Background:
    Given I am on the Automation Exercise home page

  @TC-12 @cart @regression
  Scenario: Add multiple products to the cart
    When I open the Products page
    And I add product "1" to the cart
    And I continue shopping from the cart dialog
    And I add product "2" to the cart
    And I open the cart from the add-to-cart dialog
    Then the cart contains products "1" and "2"
    And product "1" has price and total "Rs. 500"
    And product "2" has price and total "Rs. 400"
    And product "1" has quantity 1
    And product "2" has quantity 1

  @TC-13 @cart @regression
  Scenario: Set a product quantity before adding it to the cart
    When I open the first product from the home page
    Then product details are displayed
    When I set the product quantity to 4 and add it to the cart
    And I open the cart from the add-to-cart dialog
    Then product "1" is in the cart with quantity 4

  @TC-17 @cart @regression
  Scenario: Remove a product from the cart
    When I open the Products page
    And I add product "1" to the cart
    And I open the cart from the add-to-cart dialog
    Then the cart contains product "1"
    When I remove product "1" from the cart
    Then the cart is empty

  @TC-18 @category @regression
  Scenario: Browse products by category
    When I browse the "Women" category and its "Tops" subcategory
    Then the "Women - Tops Products" category products are displayed
    When I browse the "Men" category and its "Jeans" subcategory
    Then the "Men - Jeans Products" category products are displayed

  @TC-19 @brand @regression
  Scenario: Browse products by brand
    When I open the Products page
    Then the Brands section is displayed
    When I browse the "Polo" brand
    Then products from the "Polo" brand are displayed
    When I browse the "Madame" brand
    Then products from the "Madame" brand are displayed

  @TC-20 @search @cart @regression
  Scenario: Keep searched products in the cart after login
    Given a temporary test account is registered
    When I open the Products page
    And I search for "Blue Top"
    Then matching products are displayed
    When I add every search result to the cart
    And I open the cart from the add-to-cart dialog
    Then all searched products are in the cart
    When I sign in with the temporary test account
    And I open the Cart page
    Then all searched products are in the cart

  @TC-21 @product-review @regression
  Scenario: Submit a review for a product
    When I open the Products page
    Then all products are displayed
    When I open the first product in the catalog
    And I submit a valid product review
    Then the product review is submitted successfully

  @TC-22 @cart @recommended-items @regression
  Scenario: Add a recommended item to the cart
    When I scroll to the Recommended Items section
    Then the Recommended Items section is displayed
    When I add a recommended item to the cart
    And I open the cart from the add-to-cart dialog
    Then the cart contains exactly one product
