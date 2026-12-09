// Strategy: no discount. Using an object instead of null avoids "if (discount)" everywhere.
class NoDiscount {
  constructor() {
    this.code = "";
  }

  calculate() {
    return 0;
  }
}

module.exports = { NoDiscount };
