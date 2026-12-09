const { formatPrice } = require("./format");

// Observer: a customer who receives the price drops of the products they subscribed to.
// The product doesn't know how the customer is notified (app notification and email here).
class Customer {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  onPriceDrop(product, oldPrice, newPrice) {
    this.sendAppNotification(`Hi ${this.name}, ${product.name} is now ${formatPrice(newPrice)} (was ${formatPrice(oldPrice)})`);
    this.sendEmail(`${product.name} dropped to ${formatPrice(newPrice)}`);
  }

  sendAppNotification(text) {
    console.log(`[notification] ${text}`);
  }

  sendEmail(text) {
    console.log(`[email to ${this.email}] ${text}`);
  }
}

module.exports = { Customer };
