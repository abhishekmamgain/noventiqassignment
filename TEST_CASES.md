# Practice Test Automation Login - Test Cases

## Overview
This document outlines the 10 functional test cases for the Practice Test Automation Login page (https://practicetestautomation.com/practice-test-login/). The test cases are divided into 5 positive test cases and 5 negative test cases.

## Test Environment
- **URL**: https://practicetestautomation.com/practice-test-login/
- **Valid Credentials**: 
  - Username: `student`
  - Password: `Password123`
- **Browser**: Chrome (configurable)
- **Framework**: Playwright with TypeScript and Cucumber

## Positive Test Cases (5)

### TC001: Successful Login with Valid Credentials
**Objective**: Verify that a user can successfully login with valid credentials.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `student`
3. Enter password: `Password123`
4. Click Submit button

**Expected Result**:
- User should be redirected to the success page
- URL should contain "logged-in-successfully"
- Success message "Logged In Successfully" should be displayed

**Automation Status**: ✅ Automated

---

### TC002: Successful Login - Verify Page Elements
**Objective**: Verify that all expected elements are present after successful login.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `student`
3. Enter password: `Password123`
4. Click Submit button

**Expected Result**:
- User should be redirected to the success page
- Logout button should be visible
- Success message should contain correct text
- Page title should be appropriate for logged in state

**Automation Status**: ✅ Automated

---

### TC003: Successful Login - Verify URL Redirection
**Objective**: Verify that the URL changes correctly after successful login.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `student`
3. Enter password: `Password123`
4. Click Submit button

**Expected Result**:
- URL should contain "logged-in-successfully"
- Success message "Logged In Successfully" should be displayed

**Automation Status**: ✅ Automated

---

### TC004: Successful Login - Verify Page Title
**Objective**: Verify that the page title is correct after successful login.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `student`
3. Enter password: `Password123`
4. Click Submit button

**Expected Result**:
- User should be redirected to the success page
- Page title should be "Logged In Successfully | Practice Test Automation"

**Automation Status**: ✅ Automated

---

### TC005: Successful Login - Complete Flow with Logout
**Objective**: Verify the complete login and logout flow.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `student`
3. Enter password: `Password123`
4. Click Submit button
5. Click Logout button

**Expected Result**:
- User should be redirected to the success page after login
- Success message "Logged In Successfully" should be displayed
- User should be redirected back to login page after logout
- URL should contain "practice-test-login"

**Automation Status**: ✅ Automated

---

## Negative Test Cases (5)

### TC006: Failed Login with Invalid Password
**Objective**: Verify that login fails with invalid password.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `student`
3. Enter password: `wrongpassword`
4. Click Submit button

**Expected Result**:
- User should remain on the login page
- Error message "Your password is invalid!" should be displayed
- URL should not change

**Automation Status**: ✅ Automated

---

### TC007: Failed Login with Invalid Username
**Objective**: Verify that login fails with invalid username.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `wronguser`
3. Enter password: `Password123`
4. Click Submit button

**Expected Result**:
- User should remain on the login page
- Error message "Your username is invalid!" should be displayed
- URL should not change

**Automation Status**: ✅ Automated

---

### TC008: Failed Login with Invalid Username and Password
**Objective**: Verify that login fails with both invalid username and password.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `wronguser`
3. Enter password: `wrongpassword`
4. Click Submit button

**Expected Result**:
- User should remain on the login page
- Error message "Your username is invalid!" should be displayed
- URL should not change

**Automation Status**: ✅ Automated

---

### TC009: Failed Login with Empty Username
**Objective**: Verify that login fails with empty username field.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Leave username field empty
3. Enter password: `Password123`
4. Click Submit button

**Expected Result**:
- User should remain on the login page
- Error message "Your username is invalid!" should be displayed
- URL should not change

**Automation Status**: ✅ Automated

---

### TC010: Failed Login with Empty Password
**Objective**: Verify that login fails with empty password field.

**Test Steps**:
1. Navigate to https://practicetestautomation.com/practice-test-login/
2. Enter username: `student`
3. Leave password field empty
4. Click Submit button

**Expected Result**:
- User should remain on the login page
- Error message "Your password is invalid!" should be displayed
- URL should not change

**Automation Status**: ✅ Automated

---

## Test Execution Summary

### Automated Test Cases: 10/10 (100%)
- **Positive Test Cases**: 5/5 (100%)
- **Negative Test Cases**: 5/5 (100%)

### Test Framework Details
- **Automation Tool**: Playwright
- **Programming Language**: TypeScript
- **Test Framework**: Cucumber (BDD)
- **Browser**: Chrome (configurable)
- **Page Object Model**: Implemented for maintainability

### Test Data
- **Valid Credentials**: 
  - Username: `student`
  - Password: `Password123`
- **Invalid Credentials**: Various combinations as per test cases

### Reporting
- **HTML Reports**: Generated in `test-results/` directory
- **Screenshots**: Captured for each test execution
- **Videos**: Recorded for debugging purposes
- **Logs**: Detailed execution logs available

## How to Run Tests

### Run All Login Tests
```bash
npm run test:login
```

### Run Only Positive Tests
```bash
npm run test:login-positive
```

### Run Only Negative Tests
```bash
npm run test:login-negative
```

### Run in Debug Mode
```bash
npm run debug
```

## Test Results Location
- **HTML Report**: `test-results/cucumber-report.html`
- **JSON Report**: `test-results/cucumber-report.json`
- **Screenshots**: `test-results/screenshots/`
- **Videos**: `test-results/videos/`
- **Logs**: `test-results/logs/`

