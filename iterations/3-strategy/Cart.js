const { NoDiscount } = require("./discounts/NoDiscount");

const SHIPPING_FEE = 7;
const FREE_SHIPPING_FROM = 50;

// The cart only does calculations, the printing is in cartView.js.
// The discount is a strategy object: the cart calls discount.calculate() without knowing which one it is.
class Cart {
  constructor(catalog, discountCodes) {
    this.catalog = catalog;
    this.discountCodes = discountCodes;
    this.lines = [];
    this.discount = new NoDiscount();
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

  setDiscountCode(code) {
    if (code === "") {
      this.discount = new NoDiscount();
      return;
    }
    const strategy = this.discountCodes.get(code);
    if (!strategy) {
      console.log(`Error: invalid discount code ${code}`);
      return;
    }
    this.discount = strategy;
  }

  getLineTotal(line) {
    return line.product.price * line.quantity;
  }

  countItems() {
    return this.lines.reduce((count, line) => count + line.quantity, 0);
  }

  calculateTotals() {
    const subtotal = this.lines.reduce((sum, line) => sum + this.getLineTotal(line), 0);
    const discount = this.discount.calculate(subtotal, this.countItems());
    const afterDiscount = subtotal - discount;
    const shipping = afterDiscount > 0 && afterDiscount < FREE_SHIPPING_FROM ? SHIPPING_FEE : 0;
    const total = Math.round((afterDiscount + shipping) * 100) / 100;
    return { subtotal, discount, shipping, total };
  }
}

module.exports = { Cart };
