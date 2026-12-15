import {test, expect} from "@playwright/test";


test("pruebaEjemplo--00-login",async({page})=> {
 
 //LOGIN
   await page.goto("https://practicesoftwaretesting.com/");
   
await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
await page.getByRole('link', { name: "Iniciar sesión"}).click();
//Complete Users and password
await page.getByTestId("email").fill("customer3@practicesoftwaretesting.com");

await page.getByTestId("password").fill("pass123");

await page.getByTestId("login-submit").click();
//verify that the user is going to the home page

await expect(page.getByTestId("page-title")).toContainText("Mi cuenta");


await page.getByTestId("nav-menu").click()
await page.getByTestId("nav-sign-out").click();


});