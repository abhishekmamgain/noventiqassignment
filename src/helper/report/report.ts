const report = require("multiple-cucumber-html-reporter");

report.generate({
    jsonDir: "test-results",
    reportPath: "test-results/reports/",
    reportName: "Practice Login Automation Report",
    pageTitle: "Practice Test Automation Login Report",
    displayDuration: false,
    metadata: {
        browser: {
            name: "chrome",
            version: "112",
        },
        device: "Abhishek - PC",
        platform: {
            name: "Windows",
            version: "10",
        },
    },
    customData: {
        title: "Test Info",
        data: [
            { label: "Project", value: "Practice Test Automation Login" },
            { label: "Release", value: "1.0.0" },
            { label: "Cycle", value: "Login-Tests" }
        ],
    },
});