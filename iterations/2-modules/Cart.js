const SHIPPING_FEE = 7;
const FREE_SHIPPING_FROM = 50;
const VALID_DISCOUNT_CODES = ["SAVE10", "FIXED5", "BULK15"];
const BULK_MIN_ITEMS = 5;

// The cart only does calculations now, the printing is in cartView.js.
// The cart receives the catalog (it doesn't use a global variable anymore).
class Cart {
  constructor(catalog) {
    this.catalog = catalog;
    this.lines = [];
    this.discountCode = "";
  }

  add(name, quantity) {
    const product = this.catalog.find(name);
    if (!product) {
      console.log(`Error: product ${name} not found`);
      return;
    }

    const line = this.lines.find((l) => l.product === product);
    const quantityInCart = line ? line.quantity : 0;
    if (quantityInCart + quantity > product.stock) {
      console.log(`Error: not enough stock for ${name} (stock ${product.stock})`);
      return;
    }

    if (line) {
      line.quantity += quantity;
    } else {
      this.lines.push({ product, quantity });
    }
  }

  remove(name) {
    this.lines = this.lines.filter((line) => line.product.name !== name);
  }

  // the discounts are still an if/else on the code: fixed in iteration 3 (Strategy)
  setDiscountCode(code) {
    if (code !== "" && !VALID_DISCOUNT_CODES.includes(code)) {
      console.log(`Error: invalid discount code ${code}`);
      return;
    }
    this.discountCode = code;
  }

  getLineTotal(line) {
    return line.product.price * line.quantity;
  }

  countItems() {
    return this.lines.reduce((count, line) => count + line.quantity, 0);
  }

  calculateDiscount(subtotal) {
    if (this.discountCode === "SAVE10") return subtotal * 0.1;
    if (this.discountCode === "FIXED5") return Math.min(5, subtotal);
    if (this.discountCode === "BULK15" && this.countItems() >= BULK_MIN_ITEMS) return subtotal * 0.15;
    return 0;
  }

  calculateTotals() {
    const subtotal = this.lines.reduce((sum, line) => sum + this.getLineTotal(line), 0);
    const discount = this.calculateDiscount(subtotal);
    const afterDiscount = subtotal - discount;
    const shipping = afterDiscount > 0 && afterDiscount < FREE_SHIPPING_FROM ? SHIPPING_FEE : 0;
    const total = Math.round((afterDiscount + shipping) * 100) / 100;
    return { subtotal, discount, shipping, total };
  }
}

module.exports = { Cart };
