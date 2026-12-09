// Strategy: a fixed amount, but never more than the subtotal (FIXED5 = 5 off)
class FixedDiscount {
  constructor(code, amount) {
    this.code = code;
    this.amount = amount;
  }

  calculate(subtotal) {
    return Math.min(this.amount, subtotal);
  }
}

module.exports = { FixedDiscount };
