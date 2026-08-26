# Transactions Page Automation

## Tool

- Playwright
- JavaScript

## Install

Run:

npm install

Then:

npx playwright install

## Run tests

Run all tests:

npm test

Run with browser visible:

npm run test:headed

## Tests

### Test 1 - Status filter

Select `Unmatched`.

Check that the transaction count becomes less than the full 55 transactions.

**Note:** Note: The Unmatched option does not currently have a reliable or stable locator, so the locator may need to be updated. As a result, this test may fail.

### Test 2 - Search

Search for a transaction such as `Manual`.

Check that a matching transaction appears.

### Test 3 - Clear all 

Apply a filter.

Click `Clear all`.

Check that all 55 transactions are shown again.

**Note:** Note: The Unmatched option does not currently have a reliable or stable locator. As a result, this test might also fail.

## What I would improve later

With more time, I would refactor the tests using the **Page Object Model (POM)** to keep page actions and test cases more organized and reusable.

I would also add more filter combinations, pagination tests, and improve the selectors or locators where more reliable ones are available.

Due to the time limit, I kept the current implementation simple and focused on the three required scenarios.