import { test, expect } from '@playwright/test';
test('Login Functionality Test', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://www.saucedemo.com/');


    // Fill in the username and password fields
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");

    // Click the login button
    await page.click('#login-button');

    // Assert that the user is redirected to the dashboard
    //await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
   // await expect(page).toHaveURL(ROUTES.INVENTORY);



});

test("demo github",async({page})=>
{
    console.log("welcome")
});