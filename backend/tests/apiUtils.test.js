const { apiGet } = require("../utils/apiUtils");

describe("API utils", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("apiGet повертає дані при успішному запиті", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue([
        {
          id: 1,
          name: "Test product"
        }
      ])
    });

    const result = await apiGet("http://localhost:5000/api/products");

    expect(result).toEqual([
      {
        id: 1,
        name: "Test product"
      }
    ]);

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:5000/api/products"
    );
  });

  test("apiGet створює помилку при невдалому запиті", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: jest.fn().mockResolvedValue({
        message: "Товар не знайдено"
      })
    });

    await expect(
      apiGet("http://localhost:5000/api/products/1")
    ).rejects.toThrow("Товар не знайдено");
  });
});