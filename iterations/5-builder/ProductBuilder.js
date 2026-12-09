const { Product } = require("./Product");

// Builder pattern: creates a Product step by step.
// - only the name and the price are mandatory, the other fields are optional
// - each method has the name of the field, so we can't mix up the parameters
// - build() checks everything before creating the product
class ProductBuilder {
  constructor(name, price) {
    this.fields = { name, price, category: "Other", stock: 0 };
  }

  inCategory(category) {
    this.fields.category = category;
    return this;
  }

  withStock(stock) {
    this.fields.stock = stock;
    return this;
  }

  withBrand(brand) {
    this.fields.brand = brand;
    return this;
  }

  withColor(color) {
    this.fields.color = color;
    return this;
  }

  withSize(size) {
    this.fields.size = size;
    return this;
  }

  withDescription(description) {
    this.fields.description = description;
    return this;
  }

  build() {
    const { name, price, stock } = this.fields;
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("A product needs a name");
    }
    if (typeof price !== "number" || price <= 0) {
      throw new Error(`The price of ${name} must be a positive number`);
    }
    if (!Number.isInteger(stock) || stock < 0) {
      throw new Error(`The stock of ${name} must be a positive integer`);
    }
    return new Product({ ...this.fields });
  }
}

module.exports = { ProductBuilder };
