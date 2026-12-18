# Playwright Automation Framework

## Project Overview

This project is a UI Test Automation Framework developed using **Playwright** and **JavaScript** to automate end-to-end testing of the [SauceDemo](https://www.saucedemo.com/) e-commerce application.

The framework follows industry-standard automation practices, focusing on maintainability, reusability, and scalability through the implementation of the **Page Object Model (POM)** design pattern, reusable test fixtures, and centralized test data management.

The project aims to demonstrate practical QA Automation skills by validating critical user workflows, application functionality, and UI behavior through automated test execution.

## Tech Stack

- **Programming Language:** JavaScript
- **Automation Framework:** Playwright
- **Testing Framework:** Playwright Test
- **Design Pattern:** Page Object Model (POM)
- **Application Under Test:** SauceDemo

## Key Features

- Automated UI testing for login functionality.
- Positive and negative test scenarios.
- Product listing and product information validation.
- Product sorting and price validation.
- Shopping cart functionality testing.
- Reusable page objects and test fixtures.
- Centralized test data management.
- Organized test suites for better maintainability.

## Project Structure

```text
playwright-automation/
│
├── data/
│   └── users.js
│
├── fixtures/
│   └── test-fixtures.js
│
├── pages/
│   ├── LoginPage.js
│   └── ProductsPage.js
│
├── tests/
│   └── ui/
│       ├── login.spec.js
│       └── product.spec.js
│
├── playwright.config.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd playwright-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

### Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/ui/login.spec.js
```

View the HTML test report:

```bash
npx playwright show-report
```

## Learning Objectives

This project demonstrates practical experience in:

- UI Test Automation using Playwright.
- Writing and maintaining automated test cases.
- Applying Page Object Model architecture.
- Implementing reusable test fixtures.
- Managing test data separately from test scripts.
- Validating application behavior using assertions.
- Organizing automation projects using maintainable coding practices.

## Application Under Test

[SauceDemo](https://www.saucedemo.com/)

---

**Project Type:** QA Automation Portfolio Project  
**Status:** In Progress
