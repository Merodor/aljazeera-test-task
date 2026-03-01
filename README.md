# CodeceptJS BDD WebDriver - Al Jazeera Tests

## Task Description

This project is an **automated UI test suite** built with **CodeceptJS (WebDriver)** using **BDD (Given/When/Then)** format and **Page Object Model** architecture. It covers key sections of the [Al Jazeera](https://aljazeera.com/) website:

### 1. Most Read Section
- **Desktop**
  - Verify the "Most Read" section is visible.
  - Ensure the "Most Read" section contains **10 posts**.
  - Test accessibility: Clicking on the empty space next to the logo and pressing `TAB` should reveal the bypass menu; selecting "Skip to Most Read" should update the URL with `#most-read-container`.
- **Mobile**
  - Verify the "Most Read" section is **not visible**.

### 2. Livestream Page
- Validate the **video player** is visible.
- Validate the **Switch Player** button is visible.

The project implements **Allure reporting** and includes scripts for generating and viewing reports.

---

## How This Task Was Resolved

The implementation was structured with **Page Object Model (POM)** and BDD features:

1. **Page Objects**
   - `HomePage` encapsulates locators and methods for the Most Read section and accessibility tests.
   - `LivePage` encapsulates locators and methods for the Livestream player and switch button.
   - `BasePage` provides common navigation (`openFast`) and viewport resizing methods (`resizeDesktop` / `resizeMobile`).

2. **BDD Step Definitions**
   - Step definitions in `steps/` map the feature file’s Given/When/Then to the POM methods.
   - Examples:
     - `Given('I open the homepage')` → calls `homepage.openFast()`
     - `Then('I should see the Most Read section')` → calls `homepage.seeMostReadSection()`
     - `Then('the bypass accessibility link for Most Read works')` → handles focus, tab navigation, click, and URL validation.

3. **Most Read Section Implementation**
   - Waits for visibility of headers and list items.
   - Counts the posts to verify there are exactly 10.
   - Accessibility test simulates `TAB` navigation and verifies that selecting "Skip to Most Read" updates the URL and exposes the section.

4. **Livestream Page Implementation**
   - Waits for visibility of the video iframe and the switch button.

5. **Reporting**
   - Allure reporting is integrated.
   - Scripts allow generation and opening of reports: `npm run allure`.

6. **Automation Utilities**
   - `openFast()` uses JavaScript navigation and `window.stop()` to handle slow-loading infinite content.
   - Reusable methods and locators improve test maintainability and reliability across desktop and mobile viewports.

---

## How to Run the Project

### 1. Install Dependencies
```bash
npm install
````

### 2. Start ChromeDriver

```bash
npm run start:chromedriver
```

### 3. Run Tests

* **Standard run:**

```bash
npm run test
```

* **Debug mode with steps and feature details:**

```bash
npm run test:debug
```

### 4. Generate & Open Allure Report

```bash
npm run allure
```

This will generate the report in `output/allure-report` and open it in your browser.

### 5. Full Execution (Test + Report)

```bash
npm run start
```

---

## Project Structure

* `features/` – BDD feature files describing scenarios
* `steps/` – Step definitions for Given/When/Then
* `pages/` – Page Object Model classes for homepage and livestream
* `output/` – Test execution reports (Allure)
* `codecept.conf.js` – CodeceptJS configuration