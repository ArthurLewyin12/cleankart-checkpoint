const { formatPrice } = require("./format");

// Only the display of the cart (separated from the calculations)
function printCart(cart) {
  console.log("--- Cart ---");
  if (cart.lines.length === 0) {
    console.log("(empty)");
  }
  cart.lines.forEach((line) => {
    console.log(`${line.product.name} x${line.quantity} = ${formatPrice(cart.getLineTotal(line))}`);
  });

  const { subtotal, discount, shipping, total } = cart.calculateTotals();
  console.log(`Subtotal: ${formatPrice(subtotal)}`);
  if (cart.discount.code !== "") {
    console.log(`Discount (${cart.discount.code}): -${formatPrice(discount)}`);
  }
  console.log(`Shipping: ${formatPrice(shipping)}`);
  console.log(`Total: ${formatPrice(total)}`);
}

module.exports = { printCart };
