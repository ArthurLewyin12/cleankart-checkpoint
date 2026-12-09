const { formatPrice } = require("./format");

// The list of products. It also manages the price changes and the watchers.
// The catalog knows how to print and send emails: tight coupling, fixed in iteration 4 (Observer)
class Catalog {
  constructor() {
    this.products = [];
    this.watchers = [];
  }

  add(product) {
    this.products.push(product);
  }

  find(name) {
    return this.products.find((product) => product.name === name);
  }

  print() {
    console.log("--- Products ---");
    this.products.forEach((product) => console.log(product.describe()));
  }

  watch(userName, email, productName) {
    this.watchers.push({ userName, email, productName });
  }

  changePrice(name, newPrice) {
    const product = this.find(name);
    if (!product) return;

    const oldPrice = product.price;
    product.price = newPrice;
    console.log(`Price of ${name}: ${formatPrice(oldPrice)} -> ${formatPrice(newPrice)}`);
    if (newPrice < oldPrice) {
      this.watchers
        .filter((watcher) => watcher.productName === name)
        .forEach((watcher) => {
          console.log(`[notification] Hi ${watcher.userName}, ${name} is now ${formatPrice(newPrice)} (was ${formatPrice(oldPrice)})`);
          console.log(`[email to ${watcher.email}] ${name} dropped to ${formatPrice(newPrice)}`);
        });
    }
  }
}

module.exports = { Catalog };
