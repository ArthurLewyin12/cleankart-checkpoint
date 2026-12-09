const { PercentageDiscount } = require("./PercentageDiscount");
const { FixedDiscount } = require("./FixedDiscount");
const { BulkDiscount } = require("./BulkDiscount");

// The codes accepted by the shop. To add a code, we add one line here,
// the Cart doesn't change.
function createDiscountCodes() {
  const strategies = [
    new PercentageDiscount("SAVE10", 10),
    new FixedDiscount("FIXED5", 5),
    new BulkDiscount("BULK15", 15, 5),
  ];
  return new Map(strategies.map((strategy) => [strategy.code, strategy]));
}

module.exports = { createDiscountCodes };
