import {test, expect} from "@playwright/test";


test("pruebaEjemplo--002 with PlayWight",async({page})=> {

   await page.goto("https://practicesoftwaretesting.com/");
   
await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
await page.getByRole('link', { name: "Iniciar sesión"}).click();
//Complete Users and password
await page.getByTestId("email").fill("customer@practicesoftwaretesting.com");

await page.getByTestId("password").fill("welcome01");

await page.getByTestId("login-submit").click();
//verify that the user is going to the home page

await expect(page.getByTestId("page-title")).toContainText("Mi cuenta");

//Click en home
await page.getByTestId("nav-home").click();
//order de A-Z
await page.getByTestId("sort").selectOption({value:"name,asc" });

//get the list by clicking on home
const itemsAntes = page.getByTestId("product-name");
await expect(itemsAntes.first()).not.toHaveText('');
const textoInicialPrimero = await itemsAntes.first().textContent();
console.log(itemsAntes);
console.log(textoInicialPrimero);



//validation
const items = page.getByTestId("product-name");
await expect(items.first()).not.toHaveText('textoInicialPrimero');
const nombreProducto = await itemsAntes.allTextContents();
console.log(nombreProducto);



//you get the texts from the page  
const actualTitles = (await items.allTextContents()).map(text => text.trim());

// creates a copy of the array and sorts it   
const expectedTitles= [...actualTitles].sort((a, b) => a.localeCompare(b));

// compares the two arrays
console.log({ actualTitles, expectedTitles });


});