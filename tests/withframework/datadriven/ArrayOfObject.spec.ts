// import { test, Page, expect } from "@playwright/test";


//Array of Object

// const loginData = [
//     {
//         userName: "standard_user",
//         password: "secret_sauce",
//         result: "sucess"
//     },
//     {
//         userName: "standard_user",
//         password: "invalidPassword"
//     },
//     {
//         userName: "invalidUserName",
//         password: "secret_sauce"
//     },
//     {
//         userName: "invalidUserName",
//         password: "invalidPassword"
//     }
// ]

// for (const data of loginData) {
//     test(`Verify login of sauce demo ${data.userName + " " + data.password}`, async ({ page }) => {
//         await page.goto('https://www.saucedemo.com/');
//         await page.waitForTimeout(1000);
//         await page.getByPlaceholder('Username').fill(data.userName);
//         await page.waitForTimeout(1000);
//         await page.getByPlaceholder('Password').fill(data.password);
//         await page.waitForTimeout(1000);
//         await page.locator('#login-button').click();
//         await page.waitForTimeout(1000);

//         if (data.result == 'sucess') {
//             await expect(await page.getByText('Products')).toBeVisible();
//         } else {
//             await expect(await page.locator("//h3[@data-test='error']")).toBeVisible();
//         }
//     });

// }