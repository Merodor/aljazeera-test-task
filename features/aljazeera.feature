Feature: Al Jazeera Most Popular / Most Read
  Site: https://aljazeera.com/
  Section: Most Popular

  @desktop @live
  Scenario: on Desktop I should see the video player
    When I open the live page
    And I view the page as desktop
    Then I should see the video player

  @desktop @live
  Scenario: on Desktop I should see the switch player button
    When I open the live page
    And I view the page as desktop
    Then I should see the switch player button

  @desktop @homepage
  Scenario: on Desktop make sure bypass block menu item for "Most Read" is working (accessibility)
    When I open the homepage
    And I view the page as desktop
    Then the bypass accessibility link for Most Read works

  @desktop @homepage
  Scenario: on Desktop make sure the "Most Read" section is appearing
    When I open the homepage
    And I view the page as desktop
    Then I should see the Most Read section

  @desktop @homepage
  Scenario: on Desktop make sure the "Most Read" section has 10 posts
    When I open the homepage
    And I view the page as desktop
    Then the Most Read section has 10 posts

  @mobile @homepage
  Scenario: on Mobile make sure that the "Most Read" section is not appearing
    When I open the homepage
    And I view the page as mobile
    Then I should not see the Most Read section
