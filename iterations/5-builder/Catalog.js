const { formatPrice } = require("./format");

// The list of products. The watchers and the notifications are not here anymore:
// the catalog only changes the price, and the product notifies its observers.
class Catalog {
  constructor() {
    this.products = [];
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

  changePrice(name, newPrice) {
    const product = this.find(name);
    if (!product) return;

    console.log(`Price of ${name}: ${formatPrice(product.price)} -> ${formatPrice(newPrice)}`);
    product.setPrice(newPrice);
  }
}

module.exports = { Catalog };
