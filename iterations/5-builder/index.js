// ITERATION 5 (final) - Builder pattern for the products
// - Before: new Product("T-shirt", 15, "Clothes", 50, undefined, "Blue", "M", "Cotton t-shirt")
//   8 parameters in a fixed order, with undefined for the empty ones (easy to mix up)
// - Now: ProductBuilder with one method per field, only name and price are mandatory,
//   and build() validates the values
const { ProductBuilder } = require("./ProductBuilder");
const { Catalog } = require("./Catalog");
const { Cart } = require("./Cart");
const { Customer } = require("./Customer");
const { printCart } = require("./cartView");
const { createDiscountCodes } = require("./discounts/discountCodes");

const catalog = new Catalog();
catalog.add(
  new ProductBuilder("Laptop", 800)
    .inCategory("Electronics")
    .withStock(5)
    .withBrand("Dell")
    .withColor("Silver")
    .withDescription("15 inch laptop")
    .build()
);
catalog.add(new ProductBuilder("Headphones", 60).inCategory("Electronics").withStock(20).withBrand("Sony").withColor("Black").build());
catalog.add(
  new ProductBuilder("T-shirt", 15)
    .inCategory("Clothes")
    .withStock(50)
    .withColor("Blue")
    .withSize("M")
    .withDescription("Cotton t-shirt")
    .build()
);
catalog.add(new ProductBuilder("Coffee mug", 8).inCategory("Kitchen").withStock(3).build());
catalog.print();

const amina = new Customer("Amina", "amina@mail.com");
const yao = new Customer("Yao", "yao@mail.com");
catalog.find("Headphones").subscribe(amina);
catalog.find("Headphones").subscribe(yao);
catalog.find("Laptop").subscribe(yao);

const cart = new Cart(catalog, createDiscountCodes());
cart.add("Laptop", 1);
cart.add("Headphones", 2);
cart.add("T-shirt", 3);
cart.add("Coffee mug", 1);
cart.add("Coffee mug", 1);
cart.add("Laptop", 10);
cart.add("Coffee mug", 5);
cart.add("Phone", 1);
printCart(cart);

cart.setDiscountCode("SAVE10");
printCart(cart);
cart.setDiscountCode("BULK15");
printCart(cart);
cart.setDiscountCode("FAKE50");

catalog.changePrice("Headphones", 45);
catalog.changePrice("Laptop", 850);
catalog.changePrice("Laptop", 799);
printCart(cart);

cart.remove("T-shirt");
cart.remove("Laptop");
cart.remove("Headphones");
cart.setDiscountCode("FIXED5");
printCart(cart);

cart.remove("Coffee mug");
cart.setDiscountCode("");
printCart(cart);
