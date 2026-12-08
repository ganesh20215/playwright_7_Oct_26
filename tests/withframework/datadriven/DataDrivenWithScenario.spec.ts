import { test, expect } from "@playwright/test";
import loginScanrioData from "../../../test-data/loginWithScenario.json";


//Data driven with json

test(`Verify login of sauce demo with valid credentials ${loginScanrioData.validLogin}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Username').fill(loginScanrioData.validLogin.userName);
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Password').fill(loginScanrioData.validLogin.password);
    await page.waitForTimeout(1000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(1000);

    await expect(await page.getByText('Products')).toBeVisible();

});


test(`Verify login of sauce demo with invalid credentials ${loginScanrioData.invalidLogin}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Username').fill(loginScanrioData.invalidLogin.userName);
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Password').fill(loginScanrioData.invalidLogin.password);
    await page.waitForTimeout(1000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(1000);

    await expect(await page.locator("//h3[@data-test='error']")).toBeVisible();

});


