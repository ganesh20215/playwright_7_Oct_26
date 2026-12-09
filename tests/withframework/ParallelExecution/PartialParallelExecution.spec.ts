import { test, Page, expect } from "@playwright/test";


test.describe('Account Creation', () => {

    test.describe.configure({ mode: 'parallel' });

    test(`Verify new Test 1 : parallel`, async ({ page }) => {
        console.log("Verify new Test 1 : parallel");
    });

    test(`Verify new Test 2 : parallel`, async ({ page }) => {
        console.log("Verify new Test 2 : parallel");
    });

    test(`Verify new Test 3 : parallel`, async ({ page }) => {
        console.log("Verify new Test 3 : parallel");
         console.log("Good Morning...");
    });

});


test.describe('Login functionlity', () => {

    test.describe.configure({ mode: 'serial' });

    test(`Verify valid login 1 : serial`, async ({ page }) => {
        console.log("Verify valid login 1 : serial");
    });

    test(`Verify payment 2 : serial`, async ({ page }) => {
        console.log("Verify payment 2 : serial");
    });

    test(`Verify add to card 3 : serial`, async ({ page }) => {
        console.log("Verify add to card 3 : serial");
    });

});