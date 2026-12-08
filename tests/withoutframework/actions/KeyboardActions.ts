import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function keyboardActionsExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto('https://www.letskodeit.com/practice');

    const textBox = await page.locator('#autosuggest').first();
    // await textBox.fill("Sudharam");
    await textBox.pressSequentially("Test Data")

    //Ctrl+A
    await textBox.click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Control+A');

    //Ctrl+C
    await page.keyboard.press('Control+C');

    //ctrol+V
    await page.waitForTimeout(2000);
    await page.getByPlaceholder('Enter Your Name').click();
    await page.keyboard.press('Control+V');

    //delete text
    await page.waitForTimeout(2000);
    await page.keyboard.press('Control+A');
    await page.waitForTimeout(2000);
    //await page.keyboard.press('Delete');
    await page.keyboard.press('Backspace');

    await textBox.focus();
    await textBox.click();

}

keyboardActionsExample();