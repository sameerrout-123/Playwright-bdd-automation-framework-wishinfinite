@regression @eCommerceApp
Feature: wishinfinite.com - Forms Page
    
    Scenario Outline: Validate - Successful Login
        Given User navigate to the wishinfinite page
        And User click on E-Commerce App
        When User enter a username '<username>'
        And User enter a password '<password>'
        And User click on login button
        Then User should be presented with message '<loginValidationText>'

        Examples:
            | username     | password        | loginValidationText |
            | WishInfinite | WishInfinite@01 | E-Commerce App      |

    
    Scenario Outline: Place Orders
        Given User navigate to the wishinfinite page
        And User click on E-Commerce App
        When User enter a username '<username>'
        And User enter a password '<password>'
        And User click on login button
        Then User should be presented with message '<loginValidationText>'
        And User place order for product1 an product2
        And User click on View Orders
        Then Verify Order status is complete for both the product


        Examples:
            | username     | password        | loginValidationText |
            | WishInfinite | WishInfinite@01 | E-Commerce App      |


    Scenario Outline: Add a new Product
        Given User navigate to the wishinfinite page
        And User click on E-Commerce App
        When User enter a username '<username>'
        And User enter a password '<password>'
        And User click on login button
        Then User should be presented with message '<loginValidationText>'
        And User navigate to the Product Management section
        And User click on Add Product button
        And User enter Title "Test Product 4"
        And User enter Desciption "This is a Laptop"
        And User enter Price 70
        And User enter Stock 8
        And User enter Category "Electronics"
        And User click on Create button
        Then Verify the product should added in Product Management section

        Examples:
            | username     | password        | loginValidationText |
            | WishInfinite | WishInfinite@01 | E-Commerce App      |

   
    Scenario Outline: Edit and Delete the Product
        Given User navigate to the wishinfinite page
        And User click on E-Commerce App
        When User enter a username '<username>'
        And User enter a password '<password>'
        And User click on login button
        Then User should be presented with message '<loginValidationText>'
        And User navigate to the Product Management section
        And User click on Edit button
        And User Update the Product stock to 5
        And User click on Update button
        And User click on the delete button and click on OK

        Examples:
            | username     | password        | loginValidationText |
            | WishInfinite | WishInfinite@01 | E-Commerce App      |