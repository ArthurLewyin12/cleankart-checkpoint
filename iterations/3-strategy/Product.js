const { formatPrice } = require("./format");

class Product {
  // still a long parameter list: fixed in iteration 5 (Builder)
  constructor(name, price, category, stock, brand, color, size, description) {
    this.name = name;
    this.price = price;
    this.category = category;
    this.stock = stock;
    this.brand = brand;
    this.color = color;
    this.size = size;
    this.description = description;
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
