const products = [
  {
    id: 1,
    name: "Fresh Apples",
    price: 3.99,
    stock_qty: 50,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600"
  },
  {
    id: 2,
    name: "Bananas",
    price: 1.49,
    stock_qty: 60,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600"
  },
  {
    id: 3,
    name: "Whole Milk",
    price: 4.29,
    stock_qty: 30,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600"
  },
  {
    id: 4,
    name: "Fresh Bread",
    price: 2.99,
    stock_qty: 25,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600"
  },
  {
    id: 5,
    name: "Eggs",
    price: 3.79,
    stock_qty: 40,
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=600"
  },
  {
    id: 6,
    name: "Tomatoes",
    price: 2.49,
    stock_qty: 45,
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600"
  },
  {
    id: 7,
    name: "Potatoes",
    price: 5.49,
    stock_qty: 50,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600"
  },
  {
    id: 8,
    name: "Carrots",
    price: 2.19,
    stock_qty: 40,
    image: "https://images.unsplash.com/photo-1447175008436-054170c2e979?w=600"
  },
  {
    id: 9,
    name: "Broccoli",
    price: 2.89,
    stock_qty: 35,
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600"
  },
  {
    id: 10,
    name: "Strawberries",
    price: 5.99,
    stock_qty: 20,
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600"
  },
  {
    id: 11,
    name: "Blueberries",
    price: 6.49,
    stock_qty: 20,
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600"
  },
  {
    id: 12,
    name: "Orange Juice",
    price: 4.99,
    stock_qty: 25,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600"
  },
  {
    id: 13,
    name: "Chicken Breast",
    price: 8.99,
    stock_qty: 35,
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600"
  },
  {
    id: 14,
    name: "Salmon",
    price: 12.99,
    stock_qty: 20,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600"
  },
  {
    id: 15,
    name: "Cheddar Cheese",
    price: 5.29,
    stock_qty: 30,
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600"
  },
  {
    id: 16,
    name: "Greek Yogurt",
    price: 4.19,
    stock_qty: 25,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600"
  },
  {
    id: 17,
    name: "Pasta",
    price: 2.39,
    stock_qty: 70,
    image: "https://images.unsplash.com/photo-1551462147-37885acc36f1?w=600"
  },
  {
    id: 18,
    name: "Rice",
    price: 7.99,
    stock_qty: 50,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31b?w=600"
  },
  {
    id: 19,
    name: "Coffee Beans",
    price: 11.99,
    stock_qty: 30,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
  },
  {
    id: 20,
    name: "Chocolate Cookies",
    price: 3.49,
    stock_qty: 40,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
  }
];
function getProductCategory(productName) {
  const name = productName.toLowerCase();

  const categories = {
    produce: [
      "apple",
      "banana",
      "tomato",
      "potato",
      "carrot",
      "broccoli",
      "strawberry",
      "blueberry"
    ],

    dairy: [
      "milk",
      "egg",
      "cheese",
      "yogurt"
    ],

    bakery: [
      "bread"
    ],

    meat: [
      "chicken",
      "salmon",
      "beef",
      "fish"
    ],

    pantry: [
      "pasta",
      "rice",
      "coffee"
    ],

    drinks: [
      "juice",
      "water",
      "soda"
    ],

    snacks: [
      "cookie",
      "chip",
      "chocolate"
    ]
  };

  for (const category in categories) {
    const matched = categories[category].some(keyword => {
      return name.includes(keyword);
    });

    if (matched) {
      return category;
    }
  }

  return "other";
}
let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("cart") || "[]");

  if (!Array.isArray(cart)) {
    cart = [];
  }
} catch (error) {
  cart = [];
}

let appliedCoupon = null;

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts(productList = products) {
  const grid = document.getElementById("product-grid");
  const resultCount = document.getElementById("product-result-count");

  if (!grid) {
    return;
  }

  grid.innerHTML = "";

  if (resultCount) {
    const word = productList.length === 1 ? "product" : "products";
    resultCount.textContent = `${productList.length} ${word} found`;
  }

  if (productList.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">⌕</div>
        <h2>No products detected</h2>
        <p>Try changing your search or filter options.</p>
      </div>
    `;

    return;
  }

  productList.forEach(product => {
    const category = getProductCategory(product.name);

    const card = document.createElement("article");
    card.className = "card product-card";

    const stockStatus =
      product.stock_qty <= 0
        ? "Out of stock"
        : product.stock_qty <= 10
          ? "Low stock"
          : "Available";

    const stockClass =
      product.stock_qty <= 0
        ? "out"
        : product.stock_qty <= 10
          ? "low"
          : "available";

    card.innerHTML = `
      <div class="product-image-container">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <span class="category-chip">
          ${category}
        </span>

        <button
          type="button"
          class="favorite-button"
          aria-label="Add ${product.name} to favorites"
        >
          ♡
        </button>
      </div>

      <div class="content">
        <div class="product-top-row">
          <span class="product-code">
            ITEM-${String(product.id).padStart(4, "0")}
          </span>

          <span class="stock-status ${stockClass}">
            <span></span>
            ${stockStatus}
          </span>
        </div>

        <h3>${product.name}</h3>

        <div class="rating-row">
          <span class="stars">★★★★★</span>
          <span>4.${(product.id % 5) + 4}</span>
        </div>

        <div class="product-bottom-row">
          <div>
            <small>UNIT PRICE</small>
            <p class="price">
              $${Number(product.price).toFixed(2)}
            </p>
          </div>

          <div class="stock-count">
            <small>STOCK</small>
            <strong>${product.stock_qty}</strong>
          </div>
        </div>

        <button
          type="button"
          class="add-button"
          data-id="${product.id}"
          ${product.stock_qty <= 0 ? "disabled" : ""}
        >
          <span>＋</span>
          Add to Cart
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  grid.querySelectorAll(".add-button").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(Number(button.dataset.id));
    });
  });

  grid.querySelectorAll(".favorite-button").forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("selected");

      button.textContent = button.classList.contains("selected")
        ? "♥"
        : "♡";
    });
  });
}


function renderTracking() {
  const container = document.getElementById("orders-list");

  if (!container) return;

  let orders = [];

  try {
    orders = JSON.parse(localStorage.getItem("orders") || "[]");

    if (!Array.isArray(orders)) {
      orders = [];
    }
  } catch {
    orders = [];
  }

  if (orders.length === 0) {
    container.innerHTML = `
            <div class="empty-orders">
                <h2>No orders placed yet</h2>
                <p>Your completed supermarket orders will appear here.</p>

                <a href="catalog.html" class="checkout-button">
                    Start Shopping
                </a>
            </div>
        `;
    return;
  }

  container.innerHTML = "";

  orders.reverse().forEach(order => {
    const card = document.createElement("div");

    card.className = "order-card";

    card.innerHTML = `
            <h3>Order #${order.id}</h3>

            <p><strong>Status:</strong> ${order.status}</p>

            <p><strong>Total:</strong> $${Number(order.total).toFixed(2)}</p>

            <p><strong>Date:</strong>
                ${new Date(order.timestamp).toLocaleString()}
            </p>

            <h4>Items</h4>

            <ul>
                ${order.items
        .map(item => `<li>${item.name} × ${item.qty}</li>`)
        .join("")}
            </ul>
        `;

    container.appendChild(card);
  });
}

function setupCatalogControls() {
  const searchInput = document.getElementById("product-search");
  const clearSearchButton = document.getElementById("clear-search");
  const categoryFilter = document.getElementById("category-filter");
  const sortSelect = document.getElementById("sort-products");
  const stockFilter = document.getElementById("stock-filter");
  const gridButton = document.getElementById("grid-view-button");
  const compactButton = document.getElementById("compact-view-button");
  const productGrid = document.getElementById("product-grid");

  if (!productGrid) {
    return;
  }

  function updateCatalog() {
    const searchText = searchInput
      ? searchInput.value.trim().toLowerCase()
      : "";

    const selectedCategory = categoryFilter
      ? categoryFilter.value
      : "all";

    const selectedSort = sortSelect
      ? sortSelect.value
      : "featured";

    const selectedStock = stockFilter
      ? stockFilter.value
      : "all";

    let filteredProducts = products.filter(product => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchText);

      const category = getProductCategory(product.name);

      const matchesCategory =
        selectedCategory === "all" ||
        category === selectedCategory;

      let matchesStock = true;

      if (selectedStock === "available") {
        matchesStock = product.stock_qty > 0;
      }

      if (selectedStock === "low") {
        matchesStock =
          product.stock_qty > 0 &&
          product.stock_qty <= 10;
      }

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStock
      );
    });

    if (selectedSort === "name-asc") {
      filteredProducts.sort((a, b) => {
        return a.name.localeCompare(b.name);
      });
    }

    if (selectedSort === "name-desc") {
      filteredProducts.sort((a, b) => {
        return b.name.localeCompare(a.name);
      });
    }

    if (selectedSort === "price-low") {
      filteredProducts.sort((a, b) => {
        return a.price - b.price;
      });
    }

    if (selectedSort === "price-high") {
      filteredProducts.sort((a, b) => {
        return b.price - a.price;
      });
    }

    if (selectedSort === "stock-high") {
      filteredProducts.sort((a, b) => {
        return b.stock_qty - a.stock_qty;
      });
    }

    renderProducts(filteredProducts);
  }

  searchInput?.addEventListener("input", updateCatalog);
  categoryFilter?.addEventListener("change", updateCatalog);
  sortSelect?.addEventListener("change", updateCatalog);
  stockFilter?.addEventListener("change", updateCatalog);

  clearSearchButton?.addEventListener("click", () => {
    searchInput.value = "";
    searchInput.focus();
    updateCatalog();
  });

  gridButton?.addEventListener("click", () => {
    productGrid.classList.remove("compact-grid");
    gridButton.classList.add("active");
    compactButton.classList.remove("active");
  });

  compactButton?.addEventListener("click", () => {
    productGrid.classList.add("compact-grid");
    compactButton.classList.add("active");
    gridButton.classList.remove("active");
  });
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) {
    return;
  }

  const cartItem = cart.find(item => item.id === productId);
  const currentQuantity = cartItem ? cartItem.qty : 0;

  if (currentQuantity >= 10) {
    showToast("Maximum 10 units per product.");
    return;
  }

  if (currentQuantity >= product.stock_qty) {
    showToast("Not enough stock available.");
    return;
  }

  if (cartItem) {
    cartItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1
    });
  }

  saveCart();
  updateCartBadge();
  showToast(`${product.name} added to cart.`);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");

  if (!badge) {
    return;
  }

  const totalItems = cart.reduce((total, item) => {
    return total + item.qty;
  }, 0);

  badge.textContent = totalItems;
}

function calculateTotals() {
  const subtotal = cart.reduce((total, item) => {
    return total + Number(item.price) * Number(item.qty);
  }, 0);

  const discount =
    appliedCoupon === "SAVE10"
      ? subtotal * 0.1
      : 0;

  return {
    subtotal,
    discount,
    total: subtotal - discount
  };
}

function renderCart() {
  const cartBody = document.getElementById("cart-body");
  const totalElement = document.getElementById("cart-total");
  const subtotalElement = document.getElementById("cart-subtotal");
  const discountElement = document.getElementById("cart-discount");

  if (!cartBody || !totalElement) {
    return;
  }

  cartBody.innerHTML = "";

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-cart">
          Your cart is empty.
        </td>
      </tr>
    `;
  } else {
    cart.forEach(item => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${item.name}</td>

        <td>$${Number(item.price).toFixed(2)}</td>

        <td>
          <div class="quantity-controls">
            <button
              type="button"
              class="quantity-button decrease-button"
              data-id="${item.id}"
            >
              −
            </button>

            <span class="quantity-value">${item.qty}</span>

            <button
              type="button"
              class="quantity-button increase-button"
              data-id="${item.id}"
            >
              +
            </button>
          </div>
        </td>

        <td>
          $${(Number(item.price) * Number(item.qty)).toFixed(2)}
        </td>

        <td>
          <button
            type="button"
            class="remove-button"
            data-id="${item.id}"
          >
            Remove
          </button>
        </td>
      `;

      cartBody.appendChild(row);
    });
  }

  cartBody.querySelectorAll(".decrease-button").forEach(button => {
    button.addEventListener("click", () => {
      changeQuantity(Number(button.dataset.id), -1);
    });
  });

  cartBody.querySelectorAll(".increase-button").forEach(button => {
    button.addEventListener("click", () => {
      changeQuantity(Number(button.dataset.id), 1);
    });
  });

  cartBody.querySelectorAll(".remove-button").forEach(button => {
    button.addEventListener("click", () => {
      removeFromCart(Number(button.dataset.id));
    });
  });

  const totals = calculateTotals();

  if (subtotalElement) {
    subtotalElement.textContent = `$${totals.subtotal.toFixed(2)}`;
  }

  if (discountElement) {
    discountElement.textContent = `-$${totals.discount.toFixed(2)}`;
  }

  totalElement.textContent = `$${totals.total.toFixed(2)}`;
}

function changeQuantity(productId, amount) {
  const cartItem = cart.find(item => item.id === productId);
  const product = products.find(item => item.id === productId);

  if (!cartItem || !product) {
    return;
  }

  const newQuantity = cartItem.qty + amount;

  if (newQuantity < 1) {
    removeFromCart(productId);
    return;
  }

  if (newQuantity > 10) {
    showToast("Maximum 10 units per product.");
    return;
  }

  if (newQuantity > product.stock_qty) {
    showToast("Requested quantity exceeds stock.");
    return;
  }

  cartItem.qty = newQuantity;

  saveCart();
  renderCart();
  updateCartBadge();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);

  saveCart();
  renderCart();
  updateCartBadge();
  showToast("Product removed.");
}

function applyCoupon(code) {
  const normalizedCode = code.trim().toUpperCase();

  if (normalizedCode === "SAVE10") {
    appliedCoupon = "SAVE10";
    showToast("Coupon applied: 10% off.");
  } else {
    appliedCoupon = null;
    showToast("Invalid coupon.");
  }

  renderCart();
}

function checkout(form) {
  if (cart.length === 0) {
    showToast("Your cart is empty.");
    return;
  }

  const cardNumber = form
    .querySelector("#card-number")
    .value
    .replace(/\s/g, "");

  const cvv = form
    .querySelector("#cvv")
    .value
    .trim();

  if (!/^\d{16}$/.test(cardNumber)) {
    showToast("Enter a valid 16-digit card number.");
    return;
  }

  if (!/^\d{3}$/.test(cvv)) {
    showToast("Enter a valid 3-digit CVV.");
    return;
  }

  const totals = calculateTotals();

  const order = {
    id: Date.now(),
    items: cart.map(item => ({ ...item })),
    total: totals.total,
    status: "Received",
    timestamp: new Date().toISOString()
  };

  let orders = [];

  try {
    orders = JSON.parse(localStorage.getItem("orders") || "[]");

    if (!Array.isArray(orders)) {
      orders = [];
    }
  } catch (error) {
    orders = [];
  }

  orders.push(order);

  localStorage.setItem("orders", JSON.stringify(orders));

  cart = [];
  appliedCoupon = null;

  saveCart();
  renderCart();
  updateCartBadge();

  form.reset();

  showToast("Order placed successfully!");

  setTimeout(() => {
    window.location.href = "tracking.html";
  }, 1000);
}

function showToast(message) {
  const existingToast = document.querySelector(".toast");

  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement("div");

  toast.className = "toast";
  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  renderTracking();
  updateCartBadge();
  setupCatalogControls();
  setupMealPlanner();

  const couponForm = document.getElementById("coupon-form");

  if (couponForm) {
    couponForm.addEventListener("submit", event => {
      event.preventDefault();

      const couponCode =
        document.getElementById("coupon-code").value;

      applyCoupon(couponCode);
    });
  }

  const checkoutForm =
    document.getElementById("checkout-form");

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", event => {
      event.preventDefault();
      checkout(checkoutForm);
    });
  }
});

function setupMealPlanner() {
  const form = document.getElementById("meal-planner-form");

  // This function should run only on planner.html.
  if (!form) {
    return;
  }

  const mealInput =
    document.getElementById("meal-request");

  const servingsInput =
    document.getElementById("serving-count");

  const budgetInput =
    document.getElementById("meal-budget");

  const dietInput =
    document.getElementById("diet-choice");

  const results =
    document.getElementById("meal-results");

  const unsupported =
    document.getElementById("unsupported-meal");

  const title =
    document.getElementById("meal-result-title");

  const description =
    document.getElementById("meal-result-description");

  const totalElement =
    document.getElementById("meal-estimated-total");

  const budgetMessage =
    document.getElementById("meal-budget-message");

  const productContainer =
    document.getElementById("recommended-products");

  const addAllButton =
    document.getElementById("add-meal-to-cart");

  const submitButton =
    form.querySelector('button[type="submit"]');

  let currentRecommendations = [];

  async function generateMeal(mealText) {
    const cleanedMealText = mealText.trim();

    if (!cleanedMealText) {
      showToast("Enter a meal or recipe first.");
      return;
    }

    const originalButtonText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Generating...";

    results.classList.add("hidden");
    unsupported.classList.add("hidden");

    try {
      const response = await fetch("/api/meal-plan", {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          meal: cleanedMealText,
          servings: Number(servingsInput.value),
          budget: Number(budgetInput.value),
          preference: dietInput.value,

          products: products.map(product => ({
            id: product.id,
            name: product.name,
            price: product.price,
            stock_qty: product.stock_qty
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Meal generation failed."
        );
      }

      currentRecommendations = (data.items || [])
        .map(item => {
          const product = products.find(
            product =>
              product.id === Number(item.productId)
          );

          if (!product || product.stock_qty <= 0) {
            return null;
          }

          const quantity = Math.max(
            1,
            Math.min(
              Number(item.quantity) || 1,
              product.stock_qty,
              10
            )
          );

          return {
            ...product,
            quantity,
            reason:
              item.reason || "Recommended ingredient"
          };
        })
        .filter(Boolean);

      if (currentRecommendations.length === 0) {
        unsupported.classList.remove("hidden");

        unsupported.querySelector("h2").textContent =
          "No available ingredients found";

        unsupported.querySelector("p").textContent =
          "Try another meal or add more products to your catalog.";

        return;
      }

      const estimatedTotal =
        currentRecommendations.reduce(
          (sum, item) => {
            return sum + item.price * item.quantity;
          },
          0
        );

      const maximumBudget = Number(budgetInput.value);

      title.textContent =
        data.title || cleanedMealText;

      description.textContent =
        data.description ||
        "AI-generated shopping plan using available products.";

      totalElement.textContent =
        `$${estimatedTotal.toFixed(2)}`;

      if (estimatedTotal <= maximumBudget) {
        budgetMessage.textContent =
          `Within budget by $${(
            maximumBudget - estimatedTotal
          ).toFixed(2)}`;
      } else {
        budgetMessage.textContent =
          `Over budget by $${(
            estimatedTotal - maximumBudget
          ).toFixed(2)}`;
      }

      productContainer.innerHTML =
        currentRecommendations
          .map(item => {
            const lineTotal =
              item.price * item.quantity;

            return `
              <article class="recommended-product-card">
                <img
                  src="${item.image}"
                  alt="${item.name}"
                >

                <div>
                  <h3>${item.name}</h3>

                  <p>${item.reason}</p>

                  <small>
                    Quantity ${item.quantity}
                    ·
                    $${lineTotal.toFixed(2)}
                  </small>
                </div>

                <button
                  type="button"
                  class="add-recommended-item"
                  data-id="${item.id}"
                  data-quantity="${item.quantity}"
                >
                  Add
                </button>
              </article>
            `;
          })
          .join("");

      productContainer
        .querySelectorAll(".add-recommended-item")
        .forEach(button => {
          button.addEventListener("click", () => {
            const productId =
              Number(button.dataset.id);

            const quantity =
              Number(button.dataset.quantity);

            for (
              let count = 0;
              count < quantity;
              count += 1
            ) {
              addToCart(productId);
            }
          });
        });

      results.classList.remove("hidden");
    } catch (error) {
      console.error("Meal planner error:", error);

      showToast(
        error.message ||
        "The meal plan could not be generated."
      );

      unsupported.classList.remove("hidden");

      unsupported.querySelector("h2").textContent =
        "Meal AI unavailable";

      unsupported.querySelector("p").textContent =
        "Make sure the Node server is running and your API key is correct.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    generateMeal(mealInput.value);
  });

  document
    .querySelectorAll("[data-meal]")
    .forEach(button => {
      button.addEventListener("click", () => {
        const selectedMeal = button.dataset.meal;

        mealInput.value = selectedMeal;
        generateMeal(selectedMeal);
      });
    });

  if (addAllButton) {
    addAllButton.addEventListener("click", () => {
      if (currentRecommendations.length === 0) {
        showToast("Generate a meal plan first.");
        return;
      }

      currentRecommendations.forEach(item => {
        for (
          let count = 0;
          count < item.quantity;
          count += 1
        ) {
          addToCart(item.id);
        }
      });

      showToast("All meal ingredients added to cart.");
    });
  }
}