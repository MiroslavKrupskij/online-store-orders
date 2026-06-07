function calculateCartTotal(cart) {
  let totalPrice = 0;
  let totalQuantity = 0;

  cart.items.forEach((item) => {
    if (item.product) {
      totalPrice += item.product.price * item.quantity;
      totalQuantity += item.quantity;
    }
  });

  return {
    totalPrice,
    totalQuantity
  };
}

function addItemToCart(items, productId, quantity = 1) {
  if (quantity < 1) {
    throw new Error("Кількість повинна бути більшою за 0");
  }

  const updatedItems = [...items];

  const existingItem = updatedItems.find(
    (item) => item.productId === productId
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    updatedItems.push({
      productId,
      quantity
    });
  }

  return updatedItems;
}

function updateItemQuantity(items, productId, quantity) {
  if (quantity < 1) {
    throw new Error("Кількість повинна бути більшою за 0");
  }

  return items.map((item) =>
    item.productId === productId
      ? { ...item, quantity }
      : item
  );
}

function removeItemFromCart(items, productId) {
  return items.filter((item) => item.productId !== productId);
}

module.exports = {
  calculateCartTotal,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart
};