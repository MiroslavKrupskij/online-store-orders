const {
  filterProducts,
  buildProductSearchFilter
} = require("../utils/productUtils");

describe("Product utils", () => {
  const products = [
    {
      name: "Смартфон Samsung Galaxy A25",
      category: "Смартфони",
      description: "Смартфон з AMOLED-дисплеєм"
    },
    {
      name: "Ноутбук Lenovo IdeaPad 3",
      category: "Ноутбуки",
      description: "Ноутбук для навчання та роботи"
    },
    {
      name: "Навушники JBL Tune 520BT",
      category: "Аксесуари",
      description: "Бездротові навушники"
    }
  ];

  test("filterProducts знаходить товар за назвою", () => {
    const result = filterProducts(products, "lenovo");

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Ноутбук Lenovo IdeaPad 3");
  });

  test("filterProducts знаходить товар за категорією", () => {
    const result = filterProducts(products, "аксесуари");

    expect(result).toHaveLength(1);
    expect(result[0].category).toBe("Аксесуари");
  });

  test("filterProducts повертає всі товари, якщо пошук порожній", () => {
    const result = filterProducts(products, "");

    expect(result).toHaveLength(3);
  });

  test("buildProductSearchFilter формує MongoDB-фільтр для пошуку", () => {
    const result = buildProductSearchFilter("samsung");

    expect(result).toHaveProperty("$or");
    expect(result.$or).toHaveLength(3);
  });

  test("buildProductSearchFilter повертає порожній об'єкт без пошуку", () => {
    const result = buildProductSearchFilter("");

    expect(result).toEqual({});
  });
});