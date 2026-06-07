import { useEffect, useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const API_URL = `${API_BASE_URL}/api`;
const USER_ID = "guest";

const DELIVERY_STATUSES = [
  "Нове",
  "В обробці",
  "Відправлено",
  "Доставлено",
  "Скасовано"
];

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Помилка запиту");
  }

  return data;
}

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p className="category">{product.category}</p>
      <p>{product.description}</p>

      <div className="product-bottom">
        <strong>{product.price} грн</strong>
        <span>На складі: {product.stock}</span>
      </div>

      <button onClick={() => onAddToCart(product._id)}>
        Додати в кошик
      </button>
    </div>
  );
}

function CatalogSection({
  products,
  search,
  setSearch,
  onSearch,
  onResetSearch,
  onAddToCart
}) {
  return (
    <section className="section">
      <div className="section-title">
        <h2>Каталог товарів</h2>

        <form className="search-form" onSubmit={onSearch}>
          <input
            type="text"
            placeholder="Пошук товару..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">Пошук</button>

          <button type="button" onClick={onResetSearch}>
            Скинути
          </button>
        </form>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

function CartSection({ cartData, onUpdateQuantity, onRemoveFromCart }) {
  const items = cartData.cart.items;

  return (
    <div className="panel">
      <h2>Кошик</h2>

      {items.length === 0 ? (
        <p>Кошик порожній</p>
      ) : (
        <>
          {items.map((item) => (
            <div className="cart-item" key={item.product._id}>
              <div>
                <h4>{item.product.name}</h4>
                <p>{item.product.price} грн</p>
              </div>

              <div className="quantity-controls">
                <button
                  onClick={() =>
                    onUpdateQuantity(item.product._id, item.quantity - 1)
                  }
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    onUpdateQuantity(item.product._id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>

              <button
                className="danger"
                onClick={() => onRemoveFromCart(item.product._id)}
              >
                Видалити
              </button>
            </div>
          ))}

          <div className="cart-total">
            <p>Кількість: {cartData.totalQuantity}</p>
            <h3>Разом: {cartData.totalPrice} грн</h3>
          </div>
        </>
      )}
    </div>
  );
}

function CheckoutSection({ customer, setCustomer, onCheckout }) {
  function updateCustomerField(fieldName, value) {
    setCustomer({
      ...customer,
      [fieldName]: value
    });
  }

  return (
    <div className="panel">
      <h2>Оформлення замовлення</h2>

      <form className="checkout-form" onSubmit={onCheckout}>
        <input
          type="text"
          placeholder="Ім’я клієнта"
          value={customer.customerName}
          onChange={(event) =>
            updateCustomerField("customerName", event.target.value)
          }
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={customer.customerEmail}
          onChange={(event) =>
            updateCustomerField("customerEmail", event.target.value)
          }
          required
        />

        <input
          type="text"
          placeholder="Телефон"
          value={customer.customerPhone}
          onChange={(event) =>
            updateCustomerField("customerPhone", event.target.value)
          }
          required
        />

        <textarea
          placeholder="Адреса доставки"
          value={customer.deliveryAddress}
          onChange={(event) =>
            updateCustomerField("deliveryAddress", event.target.value)
          }
          required
        />

        <button type="submit">Оформити замовлення</button>
      </form>
    </div>
  );
}

function OrdersSection({ orders, onUpdateOrderStatus }) {
  return (
    <section className="section">
      <h2>Замовлення</h2>

      {orders.length === 0 ? (
        <p>Замовлень ще немає</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              <div>
                <h3>{order.customerName}</h3>
                <p>{order.customerEmail}</p>
                <p>{order.customerPhone}</p>
                <p>{order.deliveryAddress}</p>
              </div>

              <div>
                <p>
                  <strong>Сума:</strong> {order.totalPrice} грн
                </p>

                <p>
                  <strong>Статус:</strong> {order.deliveryStatus}
                </p>

                <select
                  value={order.deliveryStatus}
                  onChange={(event) =>
                    onUpdateOrderStatus(order._id, event.target.value)
                  }
                >
                  {DELIVERY_STATUSES.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div>
                <h4>Товари:</h4>

                {order.items.map((item) => (
                  <p key={`${order._id}-${item.product}`}>
                    {item.name} × {item.quantity}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function ReportSection({ report }) {
  return (
    <section className="section report-section">
      <h2>Автоматичний звіт продажів</h2>

      {report ? (
        <div className="report-grid">
          <div className="report-card">
            <span>Замовлень</span>
            <strong>{report.totalOrders}</strong>
          </div>

          <div className="report-card">
            <span>Продажі</span>
            <strong>{report.totalSales} грн</strong>
          </div>

          <div className="report-card">
            <span>Продано товарів</span>
            <strong>{report.totalProductsSold}</strong>
          </div>

          <div className="report-card">
            <span>Статуси</span>
            <strong>
              {Object.entries(report.statusReport || {})
                .map(([status, count]) => `${status}: ${count}`)
                .join(", ")}
            </strong>
          </div>
        </div>
      ) : (
        <p>Звіт ще не сформовано</p>
      )}
    </section>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [report, setReport] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const [cartData, setCartData] = useState({
    cart: { items: [] },
    totalPrice: 0,
    totalQuantity: 0
  });

  const [customer, setCustomer] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    deliveryAddress: ""
  });

  async function loadProducts(searchText = "") {
    try {
      const url = searchText
        ? `${API_URL}/products?search=${encodeURIComponent(searchText)}`
        : `${API_URL}/products`;

      const data = await fetchJson(url);
      setProducts(data);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function loadCart() {
    try {
      const data = await fetchJson(`${API_URL}/cart/${USER_ID}`);
      setCartData(data);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function loadOrders() {
    try {
      const data = await fetchJson(`${API_URL}/orders`);
      setOrders(data);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function loadReport() {
    try {
      const data = await fetchJson(`${API_URL}/reports/sales`);
      setReport(data);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function refreshMainData() {
    await loadProducts();
    await loadCart();
    await loadOrders();
    await loadReport();
  }

  useEffect(() => {
    let isActive = true;

    async function loadInitialData() {
      try {
        const [productsData, cartResponse, ordersData, reportData] =
          await Promise.all([
            fetchJson(`${API_URL}/products`),
            fetchJson(`${API_URL}/cart/${USER_ID}`),
            fetchJson(`${API_URL}/orders`),
            fetchJson(`${API_URL}/reports/sales`)
          ]);

        if (!isActive) {
          return;
        }

        setProducts(productsData);
        setCartData(cartResponse);
        setOrders(ordersData);
        setReport(reportData);
      } catch (error) {
        if (isActive) {
          setMessage(error.message);
        }
      }
    }

    loadInitialData();

    return () => {
      isActive = false;
    };
  }, []);

  async function addToCart(productId) {
    try {
      await fetchJson(`${API_URL}/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId: USER_ID,
          productId,
          quantity: 1
        })
      });

      setMessage("Товар додано до кошика");
      await loadCart();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function updateQuantity(productId, quantity) {
    if (quantity < 1) {
      return;
    }

    try {
      await fetchJson(`${API_URL}/cart/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId: USER_ID,
          productId,
          quantity
        })
      });

      setMessage("Кількість товару оновлено");
      await loadCart();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function removeFromCart(productId) {
    try {
      await fetchJson(`${API_URL}/cart/remove`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId: USER_ID,
          productId
        })
      });

      setMessage("Товар видалено з кошика");
      await loadCart();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function checkoutOrder(event) {
    event.preventDefault();

    if (cartData.cart.items.length === 0) {
      setMessage("Кошик порожній");
      return;
    }

    try {
      await fetchJson(`${API_URL}/orders/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId: USER_ID,
          ...customer
        })
      });

      setMessage("Замовлення успішно оформлено");

      setCustomer({
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        deliveryAddress: ""
      });

      await refreshMainData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function updateOrderStatus(orderId, deliveryStatus) {
    try {
      await fetchJson(`${API_URL}/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          deliveryStatus
        })
      });

      setMessage("Статус доставки оновлено");
      await loadOrders();
      await loadReport();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleSearch(event) {
    event.preventDefault();
    loadProducts(search);
  }

  function resetSearch() {
    setSearch("");
    loadProducts("");
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Online Store Orders</h1>
          <p>Інформаційна система управління замовленнями інтернет-магазину</p>
        </div>

        <div className="cart-badge">
          Кошик: {cartData.totalQuantity} товарів
        </div>
      </header>

      {message && <div className="message">{message}</div>}

      <main className="main">
        <CatalogSection
          products={products}
          search={search}
          setSearch={setSearch}
          onSearch={handleSearch}
          onResetSearch={resetSearch}
          onAddToCart={addToCart}
        />

        <section className="section two-columns">
          <CartSection
            cartData={cartData}
            onUpdateQuantity={updateQuantity}
            onRemoveFromCart={removeFromCart}
          />

          <CheckoutSection
            customer={customer}
            setCustomer={setCustomer}
            onCheckout={checkoutOrder}
          />
        </section>

        <OrdersSection
          orders={orders}
          onUpdateOrderStatus={updateOrderStatus}
        />

        <ReportSection report={report} />
      </main>
    </div>
  );
}

export default App;