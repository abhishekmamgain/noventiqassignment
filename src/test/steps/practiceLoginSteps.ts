import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import PracticeLoginPage from "../../pages/practiceLoginPage";
import { fixture } from "../../hooks/pageFixture";
import * as loginData from "../../helper/util/test-data/loginCredentials.json";

setDefaultTimeout(60 * 1000 * 2);

let practiceLoginPage: PracticeLoginPage;

Given('I navigate to the practice test automation login page', async function () {
    practiceLoginPage = new PracticeLoginPage(fixture.page);
    await practiceLoginPage.navigateToLoginPage();
});

When('I enter valid username and password', async function () {
    await practiceLoginPage.loginUser(loginData.validCredentials.username, loginData.validCredentials.password);
});

When('I click the submit button', async function () {
    await practiceLoginPage.clickSubmitButton();
});

When('I enter username {string} and password {string}', async function (username: string, password: string) {
    await practiceLoginPage.loginUser(username, password);
});

Then('I should be redirected to the success page', async function () {
    await practiceLoginPage.validateSuccessfulLogin();
});

Then('I should see {string} message', async function (expectedMessage: string) {
    const successMessage = await practiceLoginPage.getSuccessMessageText();
    expect(successMessage).toContain(expectedMessage);
});

Then('the URL should contain {string}', async function (urlPart: string) {
    await expect(fixture.page).toHaveURL(new RegExp(`.*${urlPart}.*`));
});

Then('I should see the logout button', async function () {
    const logoutButton = await practiceLoginPage.getLogoutButton();
    await expect(logoutButton).toBeVisible();
});

Then('I should see the success message with correct text', async function () {
    const successMessage = await practiceLoginPage.getSuccessMessageText();
    expect(successMessage).toContain("Logged In Successfully");
});

Then('the page title should be appropriate for logged in state', async function () {
    await expect(fixture.page).toHaveTitle("Logged In Successfully | Practice Test Automation");
});

Then('I should be able to logout successfully', async function () {
    await practiceLoginPage.logout();
    await expect(fixture.page).toHaveURL(/.*practice-test-login/);
});

Then('I should remain on the login page', async function () {
    await expect(fixture.page).toHaveURL(/.*practice-test-login/);
});

Then('I should see error message {string}', async function (expectedErrorMessage: string) {
    const errorMessage = await practiceLoginPage.getErrorMessageText();
    expect(errorMessage).toContain(expectedErrorMessage);
});

// Additional step for comprehensive validation
Then('I should see the success message is visible', async function () {
    const isVisible = await practiceLoginPage.isSuccessMessageVisible();
    expect(isVisible).toBe(true);
});

Then('I should see the error message is visible', async function () {
    const isVisible = await practiceLoginPage.isErrorMessageVisible();
    expect(isVisible).toBe(true);
});
