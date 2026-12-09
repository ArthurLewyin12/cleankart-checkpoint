const { formatPrice } = require("./format");

// Observer pattern: the Product is the "subject".
// The customers who want to know when the price drops subscribe to the product.
class Product {
  // The Product is created by the ProductBuilder, which checks the values.
  // The constructor receives one object instead of 8 parameters in a fixed order.
  constructor({ name, price, category, stock, brand, color, size, description }) {
    this.name = name;
    this.price = price;
    this.category = category;
    this.stock = stock;
    this.brand = brand;
    this.color = color;
    this.size = size;
    this.description = description;
    this.observers = [];
  }

  subscribe(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  setPrice(newPrice) {
    const oldPrice = this.price;
    this.price = newPrice;
    if (newPrice < oldPrice) {
      this.observers.forEach((observer) => observer.onPriceDrop(this, oldPrice, newPrice));
    }
  }

  describe() {
    const details = [this.category];
    if (this.brand !== undefined) details.push(this.brand);
    if (this.color !== undefined) details.push(this.color);
    if (this.size !== undefined) details.push(`size ${this.size}`);
    return `${this.name} (${details.join(", ")}) - ${formatPrice(this.price)} - stock ${this.stock}`;
  }
}

module.exports = { Product };
