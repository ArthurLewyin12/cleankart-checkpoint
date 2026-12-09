// Strategy: a percentage only if the cart has enough items (BULK15 = 15% from 5 items)
class BulkDiscount {
  constructor(code, percent, minItems) {
    this.code = code;
    this.percent = percent;
    this.minItems = minItems;
  }

  calculate(subtotal, itemCount) {
    return itemCount >= this.minItems ? subtotal * (this.percent / 100) : 0;
  }
}

module.exports = { BulkDiscount };
