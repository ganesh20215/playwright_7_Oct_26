
import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function dropDownExample() {
    let browser: Browser = await chromium.launch({
        headless: false
    });

    let context: BrowserContext = await browser.newContext();
    let page: Page = await context.newPage();

    await page.goto('https://www.letskodeit.com/practice');

    //fetch all options from dropdown
    // const options = await page.locator('#carselect').allTextContents();
    // for (const c of options) {
    //     console.log(c);
    // }

    //To select options from dropdown playwright provide 3 methods
    //1. Select by value
    // await page.locator('#carselect').selectOption('honda');
    // await page.waitForTimeout(2000);

    //2. Select by Index
    //  await page.locator('#carselect').selectOption({index : 1});
    //  await page.waitForTimeout(2000);

    //3. Select by visible text
    //  await page.locator('#carselect').selectOption({label : 'BMW'});
    //  await page.waitForTimeout(2000);


    //Multi Select dropdown
    await page.locator('#multiple-select-example').selectOption([
        'peach', 'apple'
    ]);

    //get select value from dropdown
    const value = await page.locator('#multiple-select-example').inputValue();
    console.log(value);
}

dropDownExample();