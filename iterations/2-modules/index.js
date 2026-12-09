// ITERATION 2 - modules and classes
// - Extract class: Product, Catalog, Cart (no more global variables)
// - One module per responsibility: format.js, Product.js, Catalog.js, Cart.js, cartView.js
// - Separate the calculations (Cart) from the display (cartView)
// - The cart receives the catalog in its constructor instead of reading a global list
const { Product } = require("./Product");
const { Catalog } = require("./Catalog");
const { Cart } = require("./Cart");
const { printCart } = require("./cartView");

const catalog = new Catalog();
catalog.add(new Product("Laptop", 800, "Electronics", 5, "Dell", "Silver", undefined, "15 inch laptop"));
catalog.add(new Product("Headphones", 60, "Electronics", 20, "Sony", "Black", undefined, undefined));
catalog.add(new Product("T-shirt", 15, "Clothes", 50, undefined, "Blue", "M", "Cotton t-shirt"));
catalog.add(new Product("Coffee mug", 8, "Kitchen", 3, undefined, undefined, undefined, undefined));
catalog.print();

catalog.watch("Amina", "amina@mail.com", "Headphones");
catalog.watch("Yao", "yao@mail.com", "Headphones");
catalog.watch("Yao", "yao@mail.com", "Laptop");

const cart = new Cart(catalog);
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
