// ITERATION 1 - clean code (still one file, still functions)
// Refactoring techniques used, without changing the behavior:
//   - Rename: p/c/w/d/doStuff/tot... -> products, cartLines, watchers, discountCode, addToCart, ...
//   - Extract function: findProduct, findCartLine, calculateSubtotal, calculateDiscount,
//     calculateShipping, calculateTotals, formatPrice, notifyWatchers, describeProduct
//   - Remove duplication: printCart() and getTotal() use the same calculateTotals()
//   - Replace magic numbers with named constants (shipping fee, free shipping limit, discounts)
//   - Remove dead code: oldDiscount() was never called
//   - Guard clauses instead of nested ifs, const/let instead of var, === instead of ==

const SHIPPING_FEE = 7;
const FREE_SHIPPING_FROM = 50;
const VALID_DISCOUNT_CODES = ["SAVE10", "FIXED5", "BULK15"];
const BULK_MIN_ITEMS = 5;

let products = [];
let cartLines = [];
let watchers = [];
let discountCode = "";

// ---------- helpers ----------

function formatPrice(amount) {
  return amount.toFixed(2);
}

function findProduct(name) {
  return products.find((product) => product.name === name);
}

function findCartLine(name) {
  return cartLines.find((line) => line.name === name);
}

// ---------- products ----------

// still a long parameter list: fixed in iteration 5 with the Builder pattern
function addProduct(name, price, category, stock, brand, color, size, description) {
  products.push({ name, price, category, stock, brand, color, size, description });
}

function describeProduct(product) {
  const details = [product.category];
  if (product.brand !== undefined) details.push(product.brand);
  if (product.color !== undefined) details.push(product.color);
  if (product.size !== undefined) details.push(`size ${product.size}`);
  return `${product.name} (${details.join(", ")}) - ${formatPrice(product.price)} - stock ${product.stock}`;
}

function showProducts() {
  console.log("--- Products ---");
  products.forEach((product) => console.log(describeProduct(product)));
}

// ---------- cart ----------

function addToCart(name, quantity) {
  const product = findProduct(name);
  if (!product) {
    console.log(`Error: product ${name} not found`);
    return;
  }

  const line = findCartLine(name);
  const quantityInCart = line ? line.quantity : 0;
  if (quantityInCart + quantity > product.stock) {
    console.log(`Error: not enough stock for ${name} (stock ${product.stock})`);
    return;
  }

  if (line) {
    line.quantity += quantity;
  } else {
    cartLines.push({ name, quantity });
  }
}

function removeFromCart(name) {
  cartLines = cartLines.filter((line) => line.name !== name);
}

function setDiscountCode(code) {
  if (code !== "" && !VALID_DISCOUNT_CODES.includes(code)) {
    console.log(`Error: invalid discount code ${code}`);
    return;
  }
  discountCode = code;
}

// ---------- prices ----------

function getLineTotal(line) {
  return findProduct(line.name).price * line.quantity;
}

function calculateSubtotal() {
  return cartLines.reduce((sum, line) => sum + getLineTotal(line), 0);
}

function countItems() {
  return cartLines.reduce((count, line) => count + line.quantity, 0);
}

function calculateDiscount(subtotal) {
  if (discountCode === "SAVE10") return subtotal * 0.1;
  if (discountCode === "FIXED5") return Math.min(5, subtotal);
  if (discountCode === "BULK15" && countItems() >= BULK_MIN_ITEMS) return subtotal * 0.15;
  return 0;
}

function calculateShipping(amount) {
  return amount > 0 && amount < FREE_SHIPPING_FROM ? SHIPPING_FEE : 0;
}

// one place for all the calculations (before, the code was copied in tot() and printC())
function calculateTotals() {
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount(subtotal);
  const shipping = calculateShipping(subtotal - discount);
  const total = Math.round((subtotal - discount + shipping) * 100) / 100;
  return { subtotal, discount, shipping, total };
}

function getTotal() {
  return calculateTotals().total;
}

function printCart() {
  console.log("--- Cart ---");
  if (cartLines.length === 0) {
    console.log("(empty)");
  }
  cartLines.forEach((line) => {
    console.log(`${line.name} x${line.quantity} = ${formatPrice(getLineTotal(line))}`);
  });

  const { subtotal, discount, shipping, total } = calculateTotals();
  console.log(`Subtotal: ${formatPrice(subtotal)}`);
  if (discountCode !== "") {
    console.log(`Discount (${discountCode}): -${formatPrice(discount)}`);
  }
  console.log(`Shipping: ${formatPrice(shipping)}`);
  console.log(`Total: ${formatPrice(total)}`);
}

// ---------- price drops ----------

function watchProduct(userName, email, productName) {
  watchers.push({ userName, email, productName });
}

function notifyWatchers(productName, oldPrice, newPrice) {
  watchers
    .filter((watcher) => watcher.productName === productName)
    .forEach((watcher) => {
      console.log(`[notification] Hi ${watcher.userName}, ${productName} is now ${formatPrice(newPrice)} (was ${formatPrice(oldPrice)})`);
      console.log(`[email to ${watcher.email}] ${productName} dropped to ${formatPrice(newPrice)}`);
    });
}

function changePrice(name, newPrice) {
  const product = findProduct(name);
  if (!product) return;

  const oldPrice = product.price;
  product.price = newPrice;
  console.log(`Price of ${name}: ${formatPrice(oldPrice)} -> ${formatPrice(newPrice)}`);
  if (newPrice < oldPrice) {
    notifyWatchers(name, oldPrice, newPrice);
  }
}

// ---------- scenario (same as iteration 0) ----------
addProduct("Laptop", 800, "Electronics", 5, "Dell", "Silver", undefined, "15 inch laptop");
addProduct("Headphones", 60, "Electronics", 20, "Sony", "Black", undefined, undefined);
addProduct("T-shirt", 15, "Clothes", 50, undefined, "Blue", "M", "Cotton t-shirt");
addProduct("Coffee mug", 8, "Kitchen", 3, undefined, undefined, undefined, undefined);
showProducts();

watchProduct("Amina", "amina@mail.com", "Headphones");
watchProduct("Yao", "yao@mail.com", "Headphones");
watchProduct("Yao", "yao@mail.com", "Laptop");

addToCart("Laptop", 1);
addToCart("Headphones", 2);
addToCart("T-shirt", 3);
addToCart("Coffee mug", 1);
addToCart("Coffee mug", 1);
addToCart("Laptop", 10);
addToCart("Coffee mug", 5);
addToCart("Phone", 1);
printCart();

setDiscountCode("SAVE10");
printCart();
setDiscountCode("BULK15");
printCart();
setDiscountCode("FAKE50");

changePrice("Headphones", 45);
changePrice("Laptop", 850);
changePrice("Laptop", 799);
printCart();

removeFromCart("T-shirt");
removeFromCart("Laptop");
removeFromCart("Headphones");
setDiscountCode("FIXED5");
printCart();

removeFromCart("Coffee mug");
setDiscountCode("");
printCart();

module.exports = { getTotal };
