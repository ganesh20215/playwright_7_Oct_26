import { Browser, BrowserContext, chromium, Locator, Page } from "@playwright/test";



async function windowHandleExample() {
    // let browser: Browser = await chromium.launch({
    //     headless: false
    // });

    // let context: BrowserContext = await browser.newContext();
    // let page: Page = await context.newPage();

    // await page.goto("https://www.letskodeit.com/practice");

    // //Handle window
    // // const [child] = await Promise.all([
    // //    context.waitForEvent('page'),
    // //    page.locator('#openwindow').click() 
    // // ]);

    // //Handle tabs in broser
    // const [child] = await Promise.all([
    //     context.waitForEvent('page'),
    //     page.locator('#opentab').click()
    // ]);

    // //apply wait for new window
    // await child.waitForLoadState();

    // //perform action on child window
    // await child.getByText('INTERVIEW').click();
    // await child.waitForTimeout(3000);

    // //print title of child window
    // console.log(await child.title());

    // await child.close();

    // //bringTOFront() used to jump from child to parent window

    // await page.bringToFront();

    // await page.locator('#bmwcheck').click();
    // await child.waitForTimeout(3000);

    // page.close();
    // browser.close();


    const browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(
        'https://www.hyrtutorials.com/p/window-handles-practice.html'
    );

    console.log("Parent Page Title:", await page.title());

      const [child] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator("//button[contains(text(),'Open New Window')]").click()
    ]);

    await child.waitForLoadState('domcontentloaded');

    console.log("Child Page Title:", await child.title());

    console.log("Child Page URL:", child.url());

    await child.close();

    await browser.close();



}

windowHandleExample();