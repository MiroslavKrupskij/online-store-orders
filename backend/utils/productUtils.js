function filterProducts(products, searchText) {
  const search = searchText.trim().toLowerCase();

  if (!search) {
    return products;
  }

  return products.filter((product) => {
    const name = product.name.toLowerCase();
    const category = product.category.toLowerCase();
    const description = product.description.toLowerCase();

    return (
      name.includes(search) ||
      category.includes(search) ||
      description.includes(search)
    );
  });
}

function buildProductSearchFilter(searchText) {
  if (!searchText || !searchText.trim()) {
    return {};
  }

  return {
    $or: [
      { name: { $regex: searchText, $options: "i" } },
      { category: { $regex: searchText, $options: "i" } },
      { description: { $regex: searchText, $options: "i" } }
    ]
  };
}

module.exports = {
  filterProducts,
  buildProductSearchFilter
};