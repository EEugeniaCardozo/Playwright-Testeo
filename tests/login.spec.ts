import {test, expect} from "@playwright/test";


test("pruebaEjemplo with PlayWright",async({page})=> {

await page.goto("https://practicesoftwaretesting.com/");
   
await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
await page.getByRole('link', { name: "Iniciar sesión"}).click();
//Complete Users and password
await page.getByTestId("email").fill("customer@practicesoftwaretesting.com");

await page.getByTestId("password").fill("welcome01");

await page.getByTestId("login-submit").click();
//verify that the user is going to the home page

await expect(page.getByTestId("page-title")).toContainText("Mi cuenta");




});