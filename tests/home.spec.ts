import {test, expect} from "@playwright/test";


test("pruebaEjemplo--002 with PlayWight",async({page})=> {

   await page.goto("https://practicesoftwaretesting.com/");
   
await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
await page.getByText("Iniciar sesión").click();
//Complete Users and password
await page.locator('input[id="email"]').fill("customer@practicesoftwaretesting.com");

await page.locator('input[id="password"]').fill("welcome01");

await page.locator('input[type="submit"][value="Iniciar sesión"]').click();
//verify that the user is going to the home page

await expect(page.locator("h1[data-test='page-title']")).toContainText("Mi cuenta");

//Click en home
await page.getByTestId("nav-home").click();
//order de A-Z
await page.locator("select[class='form-select']").selectOption({value:"name,asc" });

//get the list by clicking on home
const itemsAntes = page.locator('[data-test="product-name"]');
await expect(itemsAntes.first()).not.toHaveText('');
const textoInicialPrimero = await itemsAntes.first().textContent();
console.log(itemsAntes);
console.log(textoInicialPrimero);



//validation
const items = page.locator("[data-test='product-name']");
await expect(items.first()).not.toHaveText('textoInicialPrimero');
const nombreProducto = await itemsAntes.allTextContents();
console.log(nombreProducto);



//you get the texts from the page  
const actualTitles = (await items.allTextContents()).map(text => text.trim());

// creates a copy of the array and sorts it   
const expectedTitles= [...actualTitles].sort((a, b) => a.localeCompare(b));

// compares the two arrays
expect(actualTitles).toEqual(expectedTitles);



});