const {
  calculateCartTotal,
  addItemToCart,
  updateItemQuantity,
  removeItemFromCart
} = require("../utils/cartUtils");

describe("Cart utils", () => {
  test("calculateCartTotal рахує загальну суму та кількість товарів", () => {
    const cart = {
      items: [
        {
          product: { price: 1000 },
          quantity: 2
        },
        {
          product: { price: 500 },
          quantity: 3
        }
      ]
    };

    const result = calculateCartTotal(cart);

    expect(result.totalPrice).toBe(3500);
    expect(result.totalQuantity).toBe(5);
  });

  test("addItemToCart додає новий товар у кошик", () => {
    const items = [];

    const result = addItemToCart(items, "product-1", 2);

    expect(result).toEqual([
      {
        productId: "product-1",
        quantity: 2
      }
    ]);
  });

  test("addItemToCart збільшує кількість, якщо товар уже є", () => {
    const items = [
      {
        productId: "product-1",
        quantity: 2
      }
    ];

    const result = addItemToCart(items, "product-1", 3);

    expect(result[0].quantity).toBe(5);
  });

  test("updateItemQuantity змінює кількість товару", () => {
    const items = [
      {
        productId: "product-1",
        quantity: 2
      }
    ];

    const result = updateItemQuantity(items, "product-1", 4);

    expect(result[0].quantity).toBe(4);
  });

  test("removeItemFromCart видаляє товар з кошика", () => {
    const items = [
      {
        productId: "product-1",
        quantity: 2
      },
      {
        productId: "product-2",
        quantity: 1
      }
    ];

    const result = removeItemFromCart(items, "product-1");

    expect(result).toEqual([
      {
        productId: "product-2",
        quantity: 1
      }
    ]);
  });
});