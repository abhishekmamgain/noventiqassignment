import { expect, Page } from "@playwright/test";
import PlaywrightWrapper from "../helper/wrapper/PlaywrightWrappers";

export default class PracticeLoginPage {
    private base: PlaywrightWrapper;
    
    constructor(private page: Page) {
        this.base = new PlaywrightWrapper(page);
    }

    private Elements = {
        usernameInput: "input[name='username']",
        passwordInput: "input[name='password']",
        submitButton: "button.btn",
        successMessage: "h1.post-title",
        errorMessage: "div#error",
        logoutButton: "a[href*='logout']"
    }

    async navigateToLoginPage() {
        await this.base.goto("https://practicetestautomation.com/practice-test-login/");
        await expect(this.page).toHaveTitle("Test Login | Practice Test Automation");
    }

    async enterUsername(username: string) {
        await this.page.fill(this.Elements.usernameInput, username);
    }

    async enterPassword(password: string) {
        await this.page.fill(this.Elements.passwordInput, password);
    }

    async clickSubmitButton() {
        await this.page.click(this.Elements.submitButton);
    }

    async loginUser(username: string, password: string) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickSubmitButton();
    }

    async getSuccessMessage() {
        return this.page.locator(this.Elements.successMessage);
    }

    async getErrorMessage() {
        return this.page.locator(this.Elements.errorMessage);
    }

    async getLogoutButton() {
        return this.page.locator(this.Elements.logoutButton);
    }

    async isSuccessMessageVisible() {
        const successElement = await this.getSuccessMessage();
        return await successElement.isVisible();
    }

    async isErrorMessageVisible() {
        const errorElement = await this.getErrorMessage();
        return await errorElement.isVisible();
    }

    async getSuccessMessageText() {
        const successElement = await this.getSuccessMessage();
        return await successElement.textContent();
    }

    async getErrorMessageText() {
        const errorElement = await this.getErrorMessage();
        return await errorElement.textContent();
    }

    async validateSuccessfulLogin() {
        await expect(this.page).toHaveURL(/.*logged-in-successfully/);
        const successMessage = await this.getSuccessMessageText();
        expect(successMessage).toContain("Logged In Successfully");
    }

    async validateFailedLogin(expectedErrorMessage: string) {
        const errorMessage = await this.getErrorMessageText();
        expect(errorMessage).toContain(expectedErrorMessage);
    }

    async logout() {
        await this.base.waitAndClick(this.Elements.logoutButton);
    }
}
