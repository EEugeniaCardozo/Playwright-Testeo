import {test, expect} from "@playwright/test";


test("pruebaEjemplo--004 Carrito de Compras",async({page})=> {

   await page.goto("https://practicesoftwaretesting.com/");
   
await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
await page.getByRole('link', { name: "Iniciar sesión"}).click();
//Complete Users and password
await page.getByTestId("email").fill("customer3@practicesoftwaretesting.com");

await page.getByTestId("password").fill("pass123");

await page.getByTestId("login-submit").click();
//verify that the user is going to the home page

await expect(page.getByTestId("page-title")).toContainText("Mi cuenta");

//Click en home
await page.getByTestId("nav-home").click();

//search product
await page.getByTestId("search-query").fill("Measure");

//click on search
await page.getByTestId("search-submit").click();

//container card
const Tarjetita= page.locator ('[data-test="search_completed"] a.card');

await expect(Tarjetita.first()).not.toHaveText('');


//count cards
const cantidadTarjetitas = await Tarjetita.count();
if(cantidadTarjetitas > 0){
   //create an order
const aleatorioIndex = Math.floor(Math.random() * cantidadTarjetitas);
//click on the card select
await Tarjetita.nth(aleatorioIndex).click();
}
   else {
      throw new Error("No se encontraron tarjetas de productos para seleccionar.");
}

await page.getByTestId("add-to-cart").click();


//verfy that the product is added to the cart
const cartAdd= page.getByRole('alert', {name: 'Producto añadido al carrito.'});
await expect(cartAdd).toBeVisible();

//Click en home
await page.getByTestId("nav-home").click();

//search product
await page.getByTestId("search-query").fill("chisels");

//click on search
await page.getByTestId("search-submit").click();

//container card
const Tarjet = page.locator ('[data-test="search_completed"] a.card');

await expect(Tarjet.first()).not.toHaveText('');


//count cards
const cantidadTarjet = await Tarjet.count();
if(cantidadTarjet > 0){
   //create an order
const aleatorioIndex = Math.floor(Math.random() * cantidadTarjet);
//click on the card select
await Tarjet.nth(aleatorioIndex).click();
}
   else {
      throw new Error("No se encontraron tarjetas de productos para seleccionar.");
}

await page.getByTestId("add-to-cart").click();


//verfy that the product is added to the cart
const cartAñadir= page.getByRole('alert', {name: 'Producto añadido al carrito.'});
await expect(cartAñadir).toBeVisible();

//click on shopping cart
await page.getByTestId("nav-cart").click();

//verify that stay in shopping cart
await page.getByTestId("proceed-1").click();

});