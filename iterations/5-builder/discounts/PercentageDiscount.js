// Strategy: a percentage of the subtotal (SAVE10 = 10%)
class PercentageDiscount {
  constructor(code, percent) {
    this.code = code;
    this.percent = percent;
  }

  calculate(subtotal) {
    return subtotal * (this.percent / 100);
  }
}

module.exports = { PercentageDiscount };
