import {test, expect} from "@playwright/test";


test("pruebaEjemplo with PlayWright",async({page})=> {

   await page.goto("https://practicesoftwaretesting.com/");
   
await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
await page.getByText("Iniciar sesión").click();
//Complete Users and password
await page.locator('input[id="email"]').fill("customer@practicesoftwaretesting.com");

await page.locator('input[id="password"]').fill("welcome01");

await page.locator('input[type="submit"][value="Iniciar sesión"]').click();
//verify that the user is going to the home page

await expect(page.locator("h1[data-test='page-title']")).toContainText("Mi cuenta");




});