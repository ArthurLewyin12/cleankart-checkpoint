// ITERATION 4 - Observer pattern for the price drops
// - Before, the Catalog kept a list of watchers and printed the messages itself (tight coupling)
// - Now the Product is the subject: customers subscribe to it, and it calls onPriceDrop()
//   on each of them when the price goes down
// - Customer is the observer: it decides how to notify (app notification + email)
// - Removed: Catalog.watch() and the watchers list
const { Product } = require("./Product");
const { Catalog } = require("./Catalog");
const { Cart } = require("./Cart");
const { Customer } = require("./Customer");
const { printCart } = require("./cartView");
const { createDiscountCodes } = require("./discounts/discountCodes");

const catalog = new Catalog();
catalog.add(new Product("Laptop", 800, "Electronics", 5, "Dell", "Silver", undefined, "15 inch laptop"));
catalog.add(new Product("Headphones", 60, "Electronics", 20, "Sony", "Black", undefined, undefined));
catalog.add(new Product("T-shirt", 15, "Clothes", 50, undefined, "Blue", "M", "Cotton t-shirt"));
catalog.add(new Product("Coffee mug", 8, "Kitchen", 3, undefined, undefined, undefined, undefined));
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
