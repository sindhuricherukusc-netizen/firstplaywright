Feature: Ecommerce validations
@Regression
  Scenario: Placing the order
  Given a login to Ecommerce application with 'anshikaw@gmail.com' and 'Learning@830$3mK3'
    When Add "ADIDAS ORIGINAL" to Cart
    Then Verify "ADIDAS ORIGINAL" is display in the Cart
    When valid details and place the order
    Then Verify the order in present in the OrderHistory

