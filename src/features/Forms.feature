@regression @form
Feature: wishinfinite.com - Forms Page
    
    Scenario: Valid Forms submission
        Given User navigate to the wishinfinite form page
        When User type text input "Playwright"
        And User type text area "Playwright with typescript Automation."
        And User enter password "Password@123"
        And User type email "medimpacttest@gmail.com"
        And User click on submit form button
    
    Scenario: Reset Forms submission
        Given User navigate to the wishinfinite form page
        When User type text input "Playwright"
        And User type text area "Playwright with typescript Automation."
        And User enter password "Password@123"
        And User type email "medimpacttest@gmail.com"
        And User click on Reset form button

