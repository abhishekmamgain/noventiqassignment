# Practice Test Automation Login - Playwright Framework

This project contains automated tests for the Practice Test Automation Login page using Playwright with Cucumber and TypeScript.

## Test Overview

The automated tests cover login functionality for the URL: https://practicetestautomation.com/practice-test-login/

### Test Scenarios (10 Total - 5 Positive, 5 Negative)

**Positive Test Cases:**
1. **Successful login with valid credentials** - Basic login validation
2. **Successful login - verify page elements** - Check for logout button and success message
3. **Successful login - verify URL** - Validate URL contains success indicator
4. **Successful login - verify page title** - Check page title for logged in state
5. **Successful login - complete flow** - End-to-end login and logout flow

**Negative Test Cases:**
1. **Failed login with invalid password** - Wrong password validation
2. **Failed login with invalid username** - Wrong username validation
3. **Failed login with invalid credentials** - Both username and password incorrect
4. **Failed login with empty username** - Empty username validation
5. **Failed login with empty password** - Empty password validation

## Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ui_assignment_deel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

## Running the Tests

### Run All Login Tests
```bash
npm run test:login
```

### Run Only Positive Login Tests
```bash
npm run test:login-positive
```

### Run Only Negative Login Tests
```bash
npm run test:login-negative
```

### Run All Tests
```bash
npm test
```

### Run Tests in Debug Mode
```bash
npm run debug
```

### Run Failed Tests Only
```bash
npm run test:failed
```

## Test Reports

After running the tests, you can find:
- **HTML Reports**: Generated in the `test-results/` directory
- **Screenshots**: Captured during test execution in `test-results/screenshots/`
- **Videos**: Recorded test executions in `test-results/videos/`
- **Logs**: Detailed execution logs in `test-results/logs/`

## Project Structure

```
src/
├── pages/
│   └── practiceLoginPage.ts      # Page Object for Practice Login
├── test/
│   ├── features/
│   │   └── practiceLogin.feature # Login test feature file
│   └── steps/
│       └── practiceLoginSteps.ts # Login step definitions
├── helper/
│   ├── browsers/
│   │   └── browserManager.ts     # Browser management
│   ├── report/
│   │   ├── init.ts              # Report initialization
│   │   └── report.ts            # Report generation
│   └── util/
│       └── test-data/
│           └── loginCredentials.json # Login test data
│       └── logger.ts            # Logging utilities
└── hooks/
    ├── hooks.ts                 # Cucumber hooks
    └── pageFixture.ts           # Page fixture setup
```

## Configuration

### Environment Configuration
- Tests run against the production environment by default
- Environment can be changed by modifying the `ENV` variable in package.json scripts

### Browser Configuration
- Tests run in non-headless mode by default for visibility
- Browser settings can be modified in `src/helper/browsers/browserManager.ts`

### Timeout Configuration
- Default timeout is set to 120 seconds (60 * 1000 * 2)
- Can be adjusted in the step definition files

## Test Features

### Page Object Model
- Uses Page Object Model pattern for better maintainability
- Encapsulates page interactions in dedicated page classes
- Flexible selectors to handle different UI patterns

### Login Test Features
- **Comprehensive Test Coverage**: 10 test cases covering positive and negative scenarios
- **Valid Credentials Testing**: Tests successful login with correct username/password
- **Invalid Credentials Testing**: Tests various failure scenarios (wrong username, wrong password, empty fields)
- **URL Validation**: Verifies correct URL redirection after login
- **Message Validation**: Checks for success and error messages
- **Page Element Verification**: Validates presence of logout button and success indicators
- **Complete Flow Testing**: End-to-end login and logout functionality

### Screenshot Capture
- Automatically captures screenshots for each test scenario
- Helps with debugging and verification

## Test Data

The tests use the following credentials:
- **Valid Username**: `student`
- **Valid Password**: `Password123`

Invalid credentials are tested with various combinations as documented in the test cases.

## Troubleshooting

### Common Issues

1. **Browser not found**
   ```bash
   npx playwright install
   ```

2. **Tests failing due to timing**
   - Increase timeout values in step definitions
   - Add additional wait conditions

3. **Element not found**
   - Check if the page structure has changed
   - Update selectors in `practiceLoginPage.ts`

### Debug Mode
Run tests in debug mode to see the browser in action:
```bash
npm run debug
```

## Assignment Requirements Met

✅ **Playwright with TypeScript**: Complete automation framework  
✅ **Scalable and Maintainable**: Uses Page Object Model pattern  
✅ **Proper Assertions**: Comprehensive validation with expect statements  
✅ **10 Functional Test Cases**: 5 positive + 5 negative scenarios  
✅ **At Least 4 Automated Scripts**: All 10 test cases are fully automated  
✅ **Clear README**: Complete setup and execution instructions  
✅ **Test Reports**: HTML reports, screenshots, videos, and logs  

## Contributing

1. Follow the existing code structure
2. Add appropriate comments and documentation
3. Ensure all tests pass before submitting
4. Update the README for any new features

## License

This project is licensed under the ISC License.