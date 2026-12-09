# CleanKart - Refactor & Iterate an Online Shopping Cart

I started from a messy shopping cart and refactored it step by step into a clean and modular code, then I added 3 design patterns:

- **Strategy** for the discount codes
- **Observer** for the price drop notifications
- **Builder** for the creation of products

Every iteration is kept in its own folder, so we can see how the code changed:

```
iterations/
  0-messy/        the bad code we start from
  1-clean-code/   renaming, extract function, no duplication, no dead code
  2-modules/      classes and one module per responsibility
  3-strategy/     Strategy pattern for the discounts
  4-observer/     Observer pattern for the price drops
  5-builder/      Builder pattern for the products (final version)
scripts/
  check-behavior.js   checks that every iteration gives the same output
```

## Run it

```bash
npm install          # only for ESLint
npm start            # final version
npm run messy        # the messy version
npm run check        # compares the output of all the iterations
npm run lint         # ESLint on the final version
npm run lint:messy   # ESLint on the messy version
```

## What the cart does

- a catalog of products (name, price, category, stock, and optional brand, color, size, description)
- add to the cart, with a check of the stock and of the product name
- remove from the cart
- discount codes: `SAVE10` (10%), `FIXED5` (5 off), `BULK15` (15% from 5 items)
- shipping: 7, free if the total after discount is 50 or more
- customers can follow a product and receive a notification and an email when the price drops

The same scenario runs at the end of every iteration: add products, add to the cart (with errors), apply the codes, change prices, remove items.

## Refactoring without changing the behavior

A refactoring must not change what the program does. To be sure of it, `scripts/check-behavior.js` runs every iteration and compares its output, line by line, with the output of the messy version. I ran it after every change (Refactor → Test → Add Pattern → Test):

```
OK    0-messy (64 lines, same output as 0-messy)
OK    1-clean-code (64 lines, same output as 0-messy)
OK    2-modules (64 lines, same output as 0-messy)
OK    3-strategy (64 lines, same output as 0-messy)
OK    4-observer (64 lines, same output as 0-messy)
OK    5-builder (64 lines, same output as 0-messy)
```

If one line is different, the script shows the line and fails.

## Iteration 0: the code smells

- **Bad names**: `p`, `c`, `w`, `d`, `o`, `x`, `doStuff()`, `tot()`, `chg()`, `printC()`. We can't understand the code without reading everything
- **Duplicated code**: the whole calculation of the discount is copied in `tot()` and `printC()`, and the "not enough stock" check is written two times
- **Long methods**: `printC()` and `tot()` do the subtotal, the discount, the shipping and the display at the same time
- **Global variables**: the products, the cart, the watchers and the discount code are global, every function can change them
- **Magic numbers**: `7`, `50`, `0.1`, `0.15`, `5` without explanation
- **Conditional chain**: a long `if/else if` on the discount code. Adding a code means changing 3 places
- **Long parameter list**: `addP()` takes 8 parameters in a fixed order, with `undefined` for the empty ones
- **Tight coupling**: `chg()` changes the price, then prints the notifications and the emails itself
- **Dead code**: `oldDiscount()` is never called
- **Old syntax**: `var` and `==`

ESLint on this version: **56 problems** (28 `no-var`, 23 `eqeqeq`, 2 `complexity`, 1 `max-params`, 1 `max-lines-per-function`, 1 `no-unused-vars`).

## Iteration 1: clean code

Still one file and functions, but:

- **Rename**: `products`, `cartLines`, `watchers`, `discountCode`, `addToCart()`, `getTotal()`, `changePrice()`, `printCart()`...
- **Extract function**: `findProduct`, `findCartLine`, `calculateSubtotal`, `calculateDiscount`, `calculateShipping`, `notifyWatchers`, `describeProduct`, `formatPrice`
- **Remove duplication**: `printCart()` and `getTotal()` use the same `calculateTotals()`. The stock check is written once
- **Named constants**: `SHIPPING_FEE`, `FREE_SHIPPING_FROM`, `BULK_MIN_ITEMS`, `VALID_DISCOUNT_CODES`
- **Remove dead code**: `oldDiscount()` is deleted
- guard clauses (early `return`) instead of nested `if`, `const`/`let` instead of `var`, `===` instead of `==`

## Iteration 2: modules and classes

- **Extract class**: `Product`, `Catalog`, `Cart`, so no more global variables
- one module per responsibility: `format.js`, `Product.js`, `Catalog.js`, `Cart.js`, `cartView.js`
- the calculations (`Cart`) are separated from the display (`cartView.js`)
- the cart receives the catalog in its constructor instead of reading a global list

## Iteration 3: Strategy for the discounts

The `if/else` on the codes is replaced by one class per kind of discount:

- `PercentageDiscount` (SAVE10)
- `FixedDiscount` (FIXED5)
- `BulkDiscount` (BULK15)
- `NoDiscount` (no code), so the cart never has to check `if (discount)`

They all have the same method `calculate(subtotal, itemCount)`, and the cart calls it without knowing which discount it is:

```js
const discount = this.discount.calculate(subtotal, this.countItems());
```

The accepted codes are in `discounts/discountCodes.js` and given to the cart. To add a code like `WELCOME20`, I add one line there, the `Cart` doesn't change.

## Iteration 4: Observer for the price drops

- before, the `Catalog` kept a list of watchers and printed the messages itself
- now the `Product` is the subject: it has `subscribe()`, `unsubscribe()`, and `setPrice()` calls `onPriceDrop()` on its observers when the price goes down
- `Customer` is the observer: it decides how it is notified (app notification and email)

```js
const yao = new Customer("Yao", "yao@mail.com");
catalog.find("Laptop").subscribe(yao);
catalog.changePrice("Laptop", 799); // Yao is notified
```

The product doesn't know what a customer does with the notification. An SMS notifier or a wishlist could be added as a new observer without touching `Product`.

## Iteration 5: Builder for the products

Before:

```js
new Product("T-shirt", 15, "Clothes", 50, undefined, "Blue", "M", "Cotton t-shirt");
```

After:

```js
new ProductBuilder("T-shirt", 15)
  .inCategory("Clothes")
  .withStock(50)
  .withColor("Blue")
  .withSize("M")
  .withDescription("Cotton t-shirt")
  .build();
```

- only the name and the price are mandatory, the other fields are optional
- each method has the name of the field, so the parameters can't be mixed up
- `build()` checks the name, the price and the stock before creating the product

## Summary report

**What changes were made and why**

I did the refactoring in small steps and I ran the behavior check after each one. First I fixed what makes the code hard to read: the names, the duplicated calculations, the magic numbers and the dead code. Then I split the code into classes and modules, so each part has one job and there are no global variables anymore. Only after that I added the patterns, at the places where the code had a real problem: the `if/else` on the discount codes (Strategy), the catalog that printed the notifications itself (Observer), and the constructor with 8 parameters (Builder). The output stayed the same from the first to the last iteration, so the behavior didn't change.

**How clean code principles were followed**

- clear names for the variables, functions and classes
- small functions that do one thing
- DRY: the calculation of the totals exists once
- single responsibility: the cart calculates, `cartView` displays, the catalog keeps the products, the customer handles its notifications
- no magic numbers, no dead code, no global variables
- `const`/`let`, `===`, early returns
- ESLint: 56 problems on the messy version, 0 on the final version

**How patterns improved the design**

- **Strategy**: a new discount code is a new class and one line in `discountCodes.js`. The cart is closed to changes but open to new discounts, and each discount can be understood alone
- **Observer**: the product and the customers are loosely coupled. The product only knows that its observers have `onPriceDrop()`, so new ways of notifying can be added without changing it
- **Builder**: the creation of a product is readable, the optional fields are easy to skip, and a wrong product is refused by `build()` before it enters the catalog
