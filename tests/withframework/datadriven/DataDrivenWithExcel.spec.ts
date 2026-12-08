import { test, expect } from "@playwright/test";
import { ExcelReader } from "./ExcelReader";



//Read the data from excel
const excelLoginData = ExcelReader.readExcel('D:/Repo/Playwright/playwright_7_Oct_26/test-data/DemoTest.xlsx', "loginData")



test(`Verify login of sauce demo with valid credentials ${excelLoginData.validLogin}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Username').fill(excelLoginData[0].username);
    await page.waitForTimeout(1000);
    await page.getByPlaceholder('Password').fill(excelLoginData[0].password);
    await page.waitForTimeout(1000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(1000);

});
