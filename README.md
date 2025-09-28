# Practice Test Automation Login - Playwright Framework

This project contains automated tests for the Practice Test Automation Login page using Playwright with Cucumber and TypeScript.

## Test Overview

The automated tests cover login functionality for the URL: https://practicetestautomation.com/practice-test-login/

### Test Scenario

**Single Test Case:**
- **Successful login with valid credentials** - Complete login flow validation
  - Navigate to the practice test automation login page
  - Enter valid username and password
  - Click the submit button
  - Validate that "Logged In Successfully" message appears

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

### Run the Login Test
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

### Run with Specific Tags
```bash
# Run only positive login tests
npm run test:login-positive

# Run only negative login tests  
npm run test:login-negative

# Run all login tests (positive and negative)
npm run test:login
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
- **Focused Test Coverage**: Single test case covering the essential login flow
- **Valid Credentials Testing**: Tests successful login with correct username/password
- **Message Validation**: Checks for "Logged In Successfully" message
- **Complete Flow Testing**: End-to-end login functionality validation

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
✅ **Functional Test Case**: Complete login flow validation  
✅ **Automated Script**: Fully automated test execution  
✅ **Clear README**: Complete setup and execution instructions  
✅ **Test Reports**: HTML reports, screenshots, videos, and logs  

## Contributing

1. Follow the existing code structure
2. Add appropriate comments and documentation
3. Ensure all tests pass before submitting
4. Update the README for any new features

## License

This project is licensed under the ISC License.