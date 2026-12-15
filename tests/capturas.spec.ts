import { test, expect } from "@playwright/test";


test("pruebaEjemplo--005 with PlayWight", async ({ page }) => {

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


//get the list by clicking on home
const itemsAntes = page.getByTestId("product-name");
await expect(itemsAntes.first()).not.toHaveText('');
const textoInicialPrimero = await itemsAntes.first().textContent();
console.log(itemsAntes);
console.log(textoInicialPrimero);

//screenshot at the windows
await page.screenshot({path:"screenshots/sinOrdenar.png"});

//screenshot at the windows full
await page.screenshot({path:"screenshots/sin-ordenar-full.png", fullPage:true})

//hide sensitive elements
const elementSensitive = page.getByTestId("nav-menu");
await page.screenshot({
   path: 'screenshots/sin-ordenar-completa-oculto.png',
   fullPage: true,
   mask: [elementSensitive],
})

//order de A-Z
await page.getByTestId("sort").selectOption({value:"name,asc" });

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
console.log('actualTitles:', actualTitles);
console.log('expectedTitles:', expectedTitles);


//generate document pdf
await page.pdf({
   path: 'screenshots/pantalla-inicio-full.pdf',
   format:'A4',
   printBackground: true,
   landscape: true,
   margin: {
      top: '20mm',
      bottom: '20mm',
      left:'15mm',
      right: '15mm',
   },
   displayHeaderFooter: true,
   headerTemplate: '<span styles="font-size:10px; margin-left: 20px;">  Documento generado con playwright </span>',
   footerTemplate: '<span style= "font-size:10px; margin-left: 20px; "> Pagina <span class="pageNumber"></span> </span>',


})





});