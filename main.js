"use strict";

const STORAGE_KEY = "stockwise-inventory-v1";
const SESSION_KEY = "stockwise-demo-session";
const CATEGORY_SAMPLE_KEY = "stockwise-category-samples-v1";
const LOW_STOCK_DEFAULT = 10;
const PRODUCT_CATEGORIES = [
  "Drinks",
  "Snacks",
  "Food and groceries",
  "Fresh and frozen",
  "Household",
  "Personal care",
  "Baby products",
  "Stationery",
  "Electronics",
  "Clothing",
  "Hardware and tools",
  "Health"
];

const categorySampleProducts = [
  { id: "cat-drink-water", name: "Bottled Water", sku: "DRK-001", category: "Drinks", price: 0.75, stock: 48, threshold: 8, icon: "💧" },
  { id: "cat-drink-soda", name: "Soft Drink", sku: "DRK-002", category: "Drinks", price: 1.25, stock: 32, threshold: 8, icon: "🥤" },
  { id: "cat-drink-coffee", name: "Ground Coffee", sku: "DRK-003", category: "Drinks", price: 5.5, stock: 14, threshold: 5, icon: "☕" },
  { id: "cat-drink-tea", name: "Black Tea", sku: "DRK-004", category: "Drinks", price: 4.25, stock: 12, threshold: 5, icon: "🍵" },
  { id: "cat-snack-chips", name: "Potato Chips", sku: "SNK-001", category: "Snacks", price: 1.5, stock: 26, threshold: 6, icon: "🍟" },
  { id: "cat-snack-biscuits", name: "Biscuits", sku: "SNK-002", category: "Snacks", price: 2, stock: 18, threshold: 6, icon: "🍪" },
  { id: "cat-snack-candy", name: "Candy Pack", sku: "SNK-003", category: "Snacks", price: 0.5, stock: 36, threshold: 8, icon: "🍬" },
  { id: "cat-food-rice", name: "Jasmine Rice", sku: "GRC-001", category: "Food and groceries", price: 22, stock: 15, threshold: 4, icon: "🍚" },
  { id: "cat-food-noodles", name: "Instant Noodles", sku: "GRC-002", category: "Food and groceries", price: 0.75, stock: 50, threshold: 10, icon: "🍜" },
  { id: "cat-food-canned", name: "Canned Food", sku: "GRC-003", category: "Food and groceries", price: 2.5, stock: 20, threshold: 5, icon: "🥫" },
  { id: "cat-food-sauce", name: "Cooking Sauce", sku: "GRC-004", category: "Food and groceries", price: 3, stock: 11, threshold: 4, icon: "🫙" },
  { id: "cat-fresh-eggs", name: "Eggs", sku: "FRZ-001", category: "Fresh and frozen", price: 3.5, stock: 18, threshold: 5, icon: "🥚" },
  { id: "cat-fresh-vegetables", name: "Fresh Vegetables", sku: "FRZ-002", category: "Fresh and frozen", price: 4, stock: 12, threshold: 4, icon: "🥬" },
  { id: "cat-fresh-meat", name: "Frozen Meat", sku: "FRZ-003", category: "Fresh and frozen", price: 8.5, stock: 9, threshold: 3, icon: "🥩" },
  { id: "cat-fresh-icecream", name: "Ice Cream", sku: "FRZ-004", category: "Fresh and frozen", price: 5, stock: 10, threshold: 4, icon: "🍨" },
  { id: "cat-home-soap", name: "Laundry Powder", sku: "HOM-001", category: "Household", price: 7.5, stock: 13, threshold: 4, icon: "🧺" },
  { id: "cat-care-shampoo", name: "Shampoo", sku: "PER-001", category: "Personal care", price: 4.5, stock: 17, threshold: 5, icon: "🧴" },
  { id: "cat-baby-diapers", name: "Baby Diapers", sku: "BAB-001", category: "Baby products", price: 12, stock: 8, threshold: 3, icon: "🍼" },
  { id: "cat-stationery-pen", name: "Ballpoint Pens", sku: "STA-001", category: "Stationery", price: 1.25, stock: 40, threshold: 8, icon: "🖊️" },
  { id: "cat-electronics-charger", name: "Phone Charger", sku: "ELE-001", category: "Electronics", price: 9.5, stock: 7, threshold: 3, icon: "🔌" },
  { id: "cat-clothing-shirt", name: "Cotton T-shirt", sku: "CLO-001", category: "Clothing", price: 14, stock: 12, threshold: 4, icon: "👕" },
  { id: "cat-tools-hammer", name: "Claw Hammer", sku: "HAR-001", category: "Hardware and tools", price: 11, stock: 6, threshold: 2, icon: "🔨" },
  { id: "cat-health-sanitizer", name: "Hand Sanitizer", sku: "HEA-001", category: "Health", price: 3.25, stock: 16, threshold: 5, icon: "🧴" }
];

const seedData = {
  products: [
    { id: "p-1001", name: "Ceramic Coffee Mug", sku: "MUG-001", category: "Home & Living", price: 18, stock: 8, threshold: 10, icon: "☕" },
    { id: "p-1002", name: "Linen Tote Bag", sku: "BAG-014", category: "Accessories", price: 24, stock: 42, threshold: 10, icon: "👜" },
    { id: "p-1003", name: "Desk Plant", sku: "PLT-008", category: "Home & Living", price: 16, stock: 5, threshold: 8, icon: "🪴" },
    { id: "p-1004", name: "Notebook Set", sku: "STN-023", category: "Stationery", price: 12, stock: 31, threshold: 10, icon: "📒" },
    { id: "p-1005", name: "Glass Water Bottle", sku: "BOT-032", category: "Accessories", price: 29, stock: 0, threshold: 10, icon: "🫙" }
  ],
  transactions: [
    { id: "t-2001", type: "sale", productId: "p-1002", productName: "Linen Tote Bag", quantity: 2, total: 48, date: new Date().toISOString(), by: "Alex Morgan" },
    { id: "t-2002", type: "stock", productId: "p-1004", productName: "Notebook Set", quantity: 12, total: 0, date: new Date(Date.now() - 3600000).toISOString(), by: "Jordan Lee" },
    { id: "t-2003", type: "sale", productId: "p-1001", productName: "Ceramic Coffee Mug", quantity: 1, total: 18, date: new Date(Date.now() - 7200000).toISOString(), by: "Alex Morgan" }
  ]
};

const roleDetails = {
  admin: { name: "Vicheka Svean", label: "Administrator", initial: "V", nav: ["Overview", "Products", "Stock in", "Sales", "Reports"] },
  staff: { name: "Jordan Lee", label: "Staff member", initial: "J", nav: ["Overview", "Stock in", "Sales", "Reports"] },
  customer: { name: "Taylor Guest", label: "Customer · view only", initial: "T", nav: ["Overview", "Products", "Reports"] }
};

const demoAccounts = {
  "vichekasvean@email.com": { password: "admin123", role: "admin" },
  "staff@example.com": { password: "staff123", role: "staff" },
  "customer@example.com": { password: "customer123", role: "customer" }
};

const icons = {
  Overview: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="8" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="15" width="7" height="6" rx="1.5"/></svg>',
  Products: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5M12 13v8"/></svg>',
  "Stock in": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m-5 5 5-5 5 5"/><path d="M4 15v5h16v-5"/></svg>',
  Sales: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h2l2.2 10.1a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 1.9-1.4L22 9H7"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>',
  Reports: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10m8 10V4m8 16v-7"/></svg>'
};

let state = loadState();
let activeRole = null;
let activeUserEmail = "";
let activePage = "Overview";
let activeCategoryFilter = "All";
let productSearchQuery = "";
let toastTimer;

const navigationElement = document.getElementById("navigation");
const contentElement = document.getElementById("page-content");
const loginScreen = document.getElementById("login-screen");
const appShell = document.getElementById("app-shell");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const loginEmail = document.getElementById("login-email");
const loginRoleSelect = document.getElementById("login-role");
const loginPasswordGroup = document.getElementById("login-password-group");
const loginPassword = document.getElementById("login-password");
const loginRoleNote = document.getElementById("login-role-note");
const dialog = document.getElementById("product-dialog");
const productForm = document.getElementById("product-form");

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return JSON.parse(JSON.stringify(seedData));
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.products) || !Array.isArray(parsed.transactions)) throw new Error("Saved inventory has an invalid format.");
    return parsed;
  } catch (error) {
    console.error("Could not load saved inventory:", error);
    return JSON.parse(JSON.stringify(seedData));
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("Could not save inventory:", error);
    showToast("Changes could not be saved in this browser.");
    return false;
  }
}

function seedCategorySamples() {
  let samplesAdded = false;
  try {
    if (localStorage.getItem(CATEGORY_SAMPLE_KEY) === "done") return;
  } catch (error) {
    console.error("Could not check the category sample migration:", error);
  }

  const existingIds = new Set(state.products.map((product) => product.id));
  const existingSkus = new Set(state.products.map((product) => String(product.sku || "").toLowerCase()));
  const missingProducts = categorySampleProducts.filter((product) =>
    !existingIds.has(product.id) && !existingSkus.has(product.sku.toLowerCase())
  );
  if (missingProducts.length) {
    state.products.push(...missingProducts);
    samplesAdded = true;
  }
  if (samplesAdded && !saveState()) return;

  try {
    localStorage.setItem(CATEGORY_SAMPLE_KEY, "done");
  } catch (error) {
    console.error("Could not save the category sample migration:", error);
  }
}

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(value);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(date);
}

function isLowStock(product) {
  return product.stock <= product.threshold;
}

function statusFor(product) {
  if (product.stock === 0) return { text: "Out of stock", className: "out" };
  if (isLowStock(product)) return { text: "Low stock", className: "low" };
  return { text: "In stock", className: "" };
}

function getProduct(productId) {
  return state.products.find((product) => product.id === productId);
}

function getProductCategories() {
  const categories = [...PRODUCT_CATEGORIES];
  state.products.forEach((product) => {
    const category = String(product.category || "").trim();
    if (category && !categories.includes(category)) categories.push(category);
  });
  return categories;
}

function getFilteredProducts() {
  const query = productSearchQuery.toLowerCase();
  return state.products.filter((product) => {
    const inCategory = activeCategoryFilter === "All" || product.category === activeCategoryFilter;
    const matchesQuery = `${product.name} ${product.sku} ${product.category}`.toLowerCase().includes(query);
    return inCategory && matchesQuery;
  });
}

function updateProductTable() {
  const tableBody = document.getElementById("products-table-body");
  if (!tableBody) return;
  const products = getFilteredProducts();
  tableBody.innerHTML = productRows(products, activeRole === "admin");
  document.getElementById("product-count-label").textContent = products.length;
  document.querySelectorAll("[data-category-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.categoryFilter === activeCategoryFilter);
    button.setAttribute("aria-pressed", String(button.dataset.categoryFilter === activeCategoryFilter));
  });
}

function categoryOptions(selectedCategory = "") {
  const categories = getProductCategories();
  if (selectedCategory && !categories.includes(selectedCategory)) categories.push(selectedCategory);
  return `<option value="">Select a category</option>${categories.map((category) => `<option value="${escapeHtml(category)}"${category === selectedCategory ? " selected" : ""}>${escapeHtml(category)}</option>`).join("")}`;
}

function renderNavigation() {
  const role = roleDetails[activeRole];
  if (!role.nav.includes(activePage)) activePage = "Overview";
  navigationElement.innerHTML = role.nav.map((page) => {
    const count = page === "Products" ? state.products.filter(isLowStock).length : 0;
    return `<a class="nav-link${activePage === page ? " active" : ""}" href="#${encodeURIComponent(page.toLowerCase().replaceAll(" ", "-"))}" data-page="${page}">
      <span class="nav-icon">${icons[page]}</span><span>${page}</span>${count ? `<span class="nav-badge">${count}</span>` : ""}
    </a>`;
  }).join("");
}

function renderPage() {
  renderNavigation();
  document.getElementById("page-crumb").textContent = activePage;
  const displayName = activeRole === "customer" && activeUserEmail ? activeUserEmail : roleDetails[activeRole].name;
  const initial = displayName.charAt(0).toUpperCase();
  document.getElementById("profile-name").textContent = displayName;
  document.getElementById("profile-role").textContent = roleDetails[activeRole].label;
  document.getElementById("profile-avatar").textContent = initial;
  document.querySelector(".top-avatar").textContent = initial;
  const pages = { Overview: renderOverview, Products: renderProductsPage, "Stock in": renderStockInPage, Sales: renderSalesPage, Reports: renderReportsPage };
  contentElement.innerHTML = pages[activePage]();
}

function showLogin() {
  appShell.hidden = true;
  loginScreen.hidden = false;
  loginForm.reset();
  updateLoginRoleForm();
  loginError.hidden = true;
  document.getElementById("login-email").focus();
}

function updateLoginRoleForm() {
  const selectedRole = loginRoleSelect.value;
  const isCustomer = selectedRole === "customer";
  const demoEmail = Object.entries(demoAccounts).find(([, account]) => account.role === selectedRole)[0];
  loginEmail.value = demoEmail;
  loginPassword.value = "";
  loginPasswordGroup.hidden = isCustomer;
  loginPassword.required = !isCustomer;
  loginRoleNote.textContent = isCustomer
    ? `Demo email: ${demoEmail}. You can also enter another valid email. Customer access is view-only; email ownership is not verified.`
    : `Demo email: ${demoEmail}. Enter the assigned demo password to continue as ${selectedRole}.`;
}

function signIn(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const selectedRole = loginRoleSelect.value;
  const password = loginPassword.value;
  const account = demoAccounts[email];

  if (selectedRole === "customer") {
    activeRole = "customer";
  } else if (account && account.role === selectedRole && account.password === password) {
    activeRole = account.role;
  } else {
    loginError.textContent = "That email and password do not match this role. Customer demo access is available with any valid email.";
    loginError.hidden = false;
    return;
  }

  activeUserEmail = email;
  activePage = "Overview";
  activeCategoryFilter = "All";
  productSearchQuery = "";
  let sessionSaved = true;
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ role: activeRole, email: activeUserEmail }));
  } catch (error) {
    console.error("Could not remember the demo session:", error);
    sessionSaved = false;
  }
  loginError.hidden = true;
  loginScreen.hidden = true;
  appShell.hidden = false;
  renderPage();
  if (!sessionSaved) showToast("Signed in for this tab, but the browser could not remember your session.");
}

function signOut() {
  activeRole = null;
  activeUserEmail = "";
  activePage = "Overview";
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error("Could not clear the demo session:", error);
  }
  showLogin();
}

function restoreDemoSession() {
  try {
    const savedSession = localStorage.getItem(SESSION_KEY);
    if (savedSession) {
      let session;
      try {
        session = JSON.parse(savedSession);
      } catch {
        session = { role: savedSession, email: "" };
      }
      if (session && typeof session === "object" && Object.prototype.hasOwnProperty.call(roleDetails, session.role)) {
        activeRole = session.role;
        activeUserEmail = typeof session.email === "string" ? session.email : "";
        loginScreen.hidden = true;
        appShell.hidden = false;
        renderPage();
        return;
      }
    }
    if (Object.prototype.hasOwnProperty.call(roleDetails, savedSession)) {
      activeRole = savedSession;
      loginScreen.hidden = true;
      appShell.hidden = false;
      renderPage();
      return;
    }
  } catch (error) {
    console.error("Could not restore the demo session:", error);
  }
  showLogin();
}

function pageHeading(eyebrow, title, description, actions = "") {
  return `<div class="page-heading"><div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${description}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</div>`;
}

function productRows(products, includeActions = false) {
  if (!products.length) return `<tr><td class="empty-state" colspan="${includeActions ? 6 : 5}">No products found.</td></tr>`;
  return products.map((product) => {
    const status = statusFor(product);
    return `<tr>
      <td><div class="product-cell"><span class="product-thumb">${escapeHtml(product.icon || "📦")}</span><div><strong>${escapeHtml(product.name)}</strong><span>${escapeHtml(product.sku)}</span></div></div></td>
      <td>${escapeHtml(product.category)}</td><td>${money(Number(product.price))}</td>
      <td><span class="stock-indicator"><i class="stock-dot ${status.className}" aria-hidden="true"></i>${product.stock} units</span></td>
      <td><span class="status-pill ${status.className}">${status.text}</span></td>
      ${includeActions ? `<td><div class="table-actions"><button class="table-action" data-action="edit-product" data-id="${escapeHtml(product.id)}">Edit</button><button class="table-action delete" data-action="delete-product" data-id="${escapeHtml(product.id)}">Delete</button></div></td>` : ""}
    </tr>`;
  }).join("");
}

function transactionsRows(transactions) {
  if (!transactions.length) return '<tr><td class="empty-state" colspan="5">No activity recorded yet.</td></tr>';
  return transactions.map((transaction) => `<tr><td>${formatDate(transaction.date)}</td><td><span class="status-pill ${transaction.type === "sale" ? "" : "low"}">${transaction.type === "sale" ? "Sale" : "Stock in"}</span></td><td>${escapeHtml(transaction.productName)}</td><td>${transaction.type === "sale" ? `−${transaction.quantity}` : `+${transaction.quantity}`}</td><td>${transaction.type === "sale" ? money(Number(transaction.total)) : "—"}</td></tr>`).join("");
}

function statsMarkup() {
  const units = state.products.reduce((sum, product) => sum + Number(product.stock), 0);
  const low = state.products.filter(isLowStock).length;
  const sales = state.transactions.filter((item) => item.type === "sale").reduce((sum, item) => sum + Number(item.total), 0);
  const itemsSold = state.transactions.filter((item) => item.type === "sale").reduce((sum, item) => sum + Number(item.quantity), 0);
  return `<div class="stats-grid">
    <article class="stat-card"><div class="stat-top"><span class="stat-label">Total products</span><span class="stat-icon">▦</span></div><strong class="stat-value">${state.products.length}</strong><span class="stat-foot">Unique products in catalog</span></article>
    <article class="stat-card"><div class="stat-top"><span class="stat-label">Units in stock</span><span class="stat-icon green">◈</span></div><strong class="stat-value">${units.toLocaleString()}</strong><span class="stat-foot">Across all products</span></article>
    <article class="stat-card"><div class="stat-top"><span class="stat-label">Low stock alerts</span><span class="stat-icon orange">!</span></div><strong class="stat-value">${low}</strong><span class="stat-foot">${low ? '<span class="positive">Needs attention</span>' : "All stock levels look good"}</span></article>
    <article class="stat-card"><div class="stat-top"><span class="stat-label">Sales recorded</span><span class="stat-icon blue">↗</span></div><strong class="stat-value">${money(sales)}</strong><span class="stat-foot">${itemsSold} item${itemsSold === 1 ? "" : "s"} sold</span></article>
  </div>`;
}

function renderOverview() {
  const role = roleDetails[activeRole];
  const greetingName = activeRole === "customer" && activeUserEmail
    ? activeUserEmail.split("@")[0]
    : role.name.split(" ")[0];
  const lowProducts = state.products.filter(isLowStock).sort((a, b) => a.stock - b.stock);
  const recent = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const note = activeRole === "staff"
    ? '<div class="staff-note"><span>↗</span><span><strong>Staff workspace.</strong> Record incoming stock or sales here. Your updates will appear in the shared inventory report.</span></div>'
    : activeRole === "customer"
      ? '<div class="staff-note"><span>◉</span><span><strong>View-only access.</strong> You can browse product availability and reports. Inventory changes are managed by the store team.</span></div>'
      : "";
  const addButton = activeRole === "admin" ? '<button class="button button-primary" data-action="add-product"><span class="button-symbol">+</span> Add product</button>' : "";
  return `${pageHeading("INVENTORY · OVERVIEW", `Good day, ${escapeHtml(greetingName)}`, "Here’s what’s happening with your inventory today.", addButton)}
    ${note}${statsMarkup()}
    <div class="content-grid">
      <section class="panel"><div class="panel-heading"><div><h2>Product overview</h2><p class="panel-subtitle">A quick look at your inventory levels</p></div><a class="text-link" href="#products" data-page="${activeRole === "staff" ? "Stock in" : "Products"}">${activeRole === "staff" ? "Manage stock →" : "View products →"}</a></div>
        <div class="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>STATUS</th></tr></thead><tbody>${productRows(state.products.slice(0, 5))}</tbody></table></div>
      </section>
      <div class="right-column">
        <section class="panel"><div class="panel-heading"><div><h2>Low stock alerts</h2><p class="panel-subtitle">Products at or below reorder level</p></div><span class="nav-badge">${lowProducts.length} alerts</span></div>
          <div class="alert-list">${lowProducts.length ? lowProducts.slice(0, 4).map((product) => `<div class="alert-item"><span class="alert-symbol">!</span><div><strong>${escapeHtml(product.name)}</strong><span>${escapeHtml(product.sku)}</span></div><span class="alert-quantity">${product.stock} left</span></div>`).join("") : '<div class="empty-state">No low-stock products.</div>'}</div>
        </section>
        <section class="panel activity-panel"><div class="panel-heading"><div><h2>Recent activity</h2><p class="panel-subtitle">Latest inventory updates</p></div><a class="text-link" href="#reports" data-page="Reports">See all →</a></div>
          <div class="activity-list">${recent.length ? recent.slice(0, 3).map((item) => `<div class="activity-item"><span class="activity-mark ${item.type === "sale" ? "sale" : ""}">${item.type === "sale" ? "↗" : "+"}</span><div class="activity-copy"><p><strong>${item.type === "sale" ? "Sale recorded" : "Stock received"}</strong> · ${escapeHtml(item.productName)}</p><span>${item.type === "sale" ? `${item.quantity} unit${item.quantity === 1 ? "" : "s"} · ${money(Number(item.total))}` : `${item.quantity} units added`} · ${formatDate(item.date)}</span></div></div>`).join("") : '<div class="empty-state">No activity yet.</div>'}</div>
        </section>
      </div>
    </div>`;
}

function renderProductsPage() {
  const actions = activeRole === "admin" ? '<button class="button button-primary" data-action="add-product"><span class="button-symbol">+</span> Add product</button>' : "";
  const categories = ["All", ...getProductCategories()];
  if (activeCategoryFilter !== "All" && !categories.includes(activeCategoryFilter)) activeCategoryFilter = "All";
  const categoryFilters = categories.map((category) => {
    const count = category === "All"
      ? state.products.length
      : state.products.filter((product) => product.category === category).length;
    return `<button class="category-filter${activeCategoryFilter === category ? " active" : ""}" type="button" data-category-filter="${escapeHtml(category)}" aria-pressed="${activeCategoryFilter === category}">${escapeHtml(category)}<span>${count}</span></button>`;
  }).join("");
  const products = getFilteredProducts();
  return `${pageHeading("CATALOG", "Products", activeRole === "customer" ? "Browse products and check current availability." : "Manage your products, prices, and stock levels.", actions)}
    <section class="panel">
      <div class="panel-heading"><div><h2>Browse categories</h2><p class="panel-subtitle">Choose a category to see all matching products</p></div><input class="search-field" id="product-search" type="search" value="${escapeHtml(productSearchQuery)}" placeholder="Search products..." aria-label="Search products" /></div>
      <div class="category-filters" aria-label="Filter products by category">${categoryFilters}</div>
      <div class="panel-heading product-results-heading"><div><h2>Products <span class="panel-subtitle inline-subtitle">(<span id="product-count-label">${products.length}</span>)</span></h2><p class="panel-subtitle">Product catalog and live stock levels</p></div></div>
      <div class="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>STATUS</th>${activeRole === "admin" ? "<th>ACTIONS</th>" : ""}</tr></thead><tbody id="products-table-body">${productRows(products, activeRole === "admin")}</tbody></table></div>
    </section>`;
}

function transactionFormMarkup(type) {
  const isStock = type === "stock";
  const actionLabel = isStock ? "Record stock in" : "Record sale";
  const availableProducts = state.products.filter((product) => isStock || product.stock > 0);
  return `${pageHeading(isStock ? "INVENTORY UPDATE" : "SALES", actionLabel, isStock ? "Log new goods received to keep stock levels up to date." : "Record items sold to update inventory and sales reports.")}
    <div class="staff-note"><span>${isStock ? "↗" : "✓"}</span><span><strong>Shared inventory update.</strong> Saving this form updates product stock and adds an entry to the reports.</span></div>
    <section class="panel form-panel"><div class="panel-heading"><div><h2>${actionLabel}</h2><p class="panel-subtitle">Fill in the details below</p></div></div>
      <div class="form-panel-body"><p>${isStock ? "Add received quantities to the existing stock for a product." : "Stock is automatically reduced when you record a sale."}</p>
        ${availableProducts.length ? `<form id="transaction-form" data-type="${type}"><div class="form-grid">
          <label class="form-span">Product<select name="productId" required><option value="">Select a product</option>${availableProducts.map((product) => `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)} · ${product.stock} in stock</option>`).join("")}</select></label>
          <label>Quantity<input name="quantity" type="number" min="1" step="1" required placeholder="Enter quantity" /></label>
          ${isStock ? '<label>Reference (optional)<input name="reference" maxlength="60" placeholder="Invoice or delivery note" /></label>' : '<label>Unit price ($)<input name="unitPrice" type="number" min="0" step="0.01" required placeholder="Enter sale price" /></label>'}
          <label class="form-span">Notes (optional)<input name="notes" maxlength="140" placeholder="Add a note for the report" /></label>
        </div><div class="form-actions"><button class="button button-quiet" type="reset">Clear form</button><button class="button button-primary" type="submit">${actionLabel}</button></div></form>` : '<div class="empty-state">There are no products available. Ask an administrator to add products first.</div>'}
      </div>
    </section>`;
}

function renderStockInPage() {
  const history = [...state.transactions].filter((item) => item.type === "stock").sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  return `${transactionFormMarkup("stock")}<section class="panel lower-panel"><div class="panel-heading"><div><h2>Recent stock receipts</h2><p class="panel-subtitle">Latest stock-in records</p></div></div><div class="table-wrap"><table><thead><tr><th>DATE</th><th>TYPE</th><th>PRODUCT</th><th>QUANTITY</th><th>VALUE</th></tr></thead><tbody>${transactionsRows(history)}</tbody></table></div></section>`;
}

function renderSalesPage() {
  const sales = [...state.transactions].filter((item) => item.type === "sale").sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);
  return `${transactionFormMarkup("sale")}<section class="panel lower-panel"><div class="panel-heading"><div><h2>Recent sales</h2><p class="panel-subtitle">Latest recorded sales</p></div></div><div class="table-wrap"><table><thead><tr><th>DATE</th><th>TYPE</th><th>PRODUCT</th><th>QUANTITY</th><th>VALUE</th></tr></thead><tbody>${transactionsRows(sales)}</tbody></table></div></section>`;
}

function renderReportsPage() {
  const sorted = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  const sales = state.transactions.filter((item) => item.type === "sale");
  const stock = state.transactions.filter((item) => item.type === "stock");
  const revenue = sales.reduce((total, item) => total + Number(item.total), 0);
  const sold = sales.reduce((total, item) => total + Number(item.quantity), 0);
  const received = stock.reduce((total, item) => total + Number(item.quantity), 0);
  return `${pageHeading("INSIGHTS", "Reports", "A clear view of sales, stock movement, and product availability.")}
    <div class="report-summary">
      <article class="report-callout"><span>Total sales recorded</span><strong>${money(revenue)}</strong><small>From ${sales.length} sale${sales.length === 1 ? "" : "s"} in this workspace</small></article>
      <article class="report-callout"><span>Items sold</span><strong>${sold}</strong><small>${state.products.length} products in the catalog</small></article>
      <article class="report-callout"><span>Units received</span><strong>${received}</strong><small>${state.products.filter(isLowStock).length} products need a stock check</small></article>
    </div>
    <section class="panel"><div class="panel-heading"><div><h2>Inventory report</h2><p class="panel-subtitle">Current product stock levels</p></div><button class="button button-quiet" data-action="export-report">↓ Export CSV</button></div><div class="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>STATUS</th></tr></thead><tbody>${productRows(state.products)}</tbody></table></div></section>
    <section class="panel lower-panel"><div class="panel-heading"><div><h2>Activity log</h2><p class="panel-subtitle">Recorded sales and stock receipts</p></div></div><div class="table-wrap"><table><thead><tr><th>DATE</th><th>TYPE</th><th>PRODUCT</th><th>QUANTITY</th><th>VALUE</th></tr></thead><tbody>${transactionsRows(sorted)}</tbody></table></div></section>`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3000);
}

function openProductDialog(product = null) {
  productForm.reset();
  document.getElementById("product-category").innerHTML = categoryOptions(product ? product.category : "");
  document.getElementById("product-id").value = product ? product.id : "";
  document.getElementById("dialog-title").textContent = product ? "Edit product" : "Add a product";
  document.getElementById("product-name").value = product ? product.name : "";
  document.getElementById("product-sku").value = product ? product.sku : "";
  document.getElementById("product-category").value = product ? product.category : "";
  document.getElementById("product-price").value = product ? product.price : "";
  document.getElementById("product-stock").value = product ? product.stock : "";
  document.getElementById("product-threshold").value = product ? product.threshold : LOW_STOCK_DEFAULT;
  dialog.showModal();
  document.getElementById("product-name").focus();
}

function handleProductSave(event) {
  event.preventDefault();
  if (activeRole !== "admin") return;
  const id = document.getElementById("product-id").value;
  const sku = document.getElementById("product-sku").value.trim();
  const duplicate = state.products.find((product) => product.sku.toLowerCase() === sku.toLowerCase() && product.id !== id);
  if (duplicate) {
    showToast("That SKU is already in use. Please choose another.");
    document.getElementById("product-sku").focus();
    return;
  }
  const previous = getProduct(id);
  const product = {
    id: id || `p-${Date.now()}`,
    name: document.getElementById("product-name").value.trim(),
    sku,
    category: document.getElementById("product-category").value.trim(),
    price: Number(document.getElementById("product-price").value),
    stock: Number(document.getElementById("product-stock").value),
    threshold: Number(document.getElementById("product-threshold").value),
    icon: previous ? previous.icon : "📦"
  };
  if (previous) state.products = state.products.map((item) => item.id === id ? product : item);
  else state.products.unshift(product);
  const saved = saveState();
  dialog.close();
  renderPage();
  if (saved) showToast(previous ? "Product updated." : "Product added.");
}

function deleteProduct(productId) {
  if (activeRole !== "admin") return;
  const product = getProduct(productId);
  if (!product) return;
  if (!window.confirm(`Delete "${product.name}" from the catalog? Existing report entries will remain.`)) return;
  state.products = state.products.filter((item) => item.id !== productId);
  const saved = saveState();
  renderPage();
  if (saved) showToast("Product deleted.");
}

function handleTransaction(event) {
  event.preventDefault();
  if (activeRole === "customer") return;
  const form = event.currentTarget;
  const data = new FormData(form);
  const product = getProduct(String(data.get("productId")));
  const quantity = Number(data.get("quantity"));
  const type = form.dataset.type;
  if (!product || !Number.isInteger(quantity) || quantity <= 0) {
    showToast("Select a product and enter a valid quantity.");
    return;
  }
  if (type === "sale" && quantity > product.stock) {
    showToast(`Only ${product.stock} unit${product.stock === 1 ? "" : "s"} available.`);
    return;
  }
  let total = 0;
  if (type === "sale") {
    const unitPrice = Number(data.get("unitPrice"));
    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      showToast("Enter a valid sale price.");
      return;
    }
    product.stock -= quantity;
    total = Math.round(unitPrice * quantity * 100) / 100;
  } else {
    product.stock += quantity;
  }
  state.transactions.unshift({
    id: `t-${Date.now()}`,
    type,
    productId: product.id,
    productName: product.name,
    quantity,
    total,
    date: new Date().toISOString(),
    by: roleDetails[activeRole].name,
    note: String(data.get("notes") || data.get("reference") || "").trim()
  });
  const saved = saveState();
  renderPage();
  if (saved) showToast(type === "sale" ? "Sale recorded and stock updated." : "Stock receipt recorded.");
}

function exportCsv() {
  const headers = ["Product", "SKU", "Category", "Unit price", "Stock units", "Low-stock threshold", "Status"];
  const rows = state.products.map((product) => [product.name, product.sku, product.category, product.price, product.stock, product.threshold, statusFor(product).text]);
  const csv = [headers, ...rows].map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "stockwise-inventory-report.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Inventory report exported.");
}

navigationElement.addEventListener("click", (event) => {
  const link = event.target.closest("[data-page]");
  if (!link) return;
  event.preventDefault();
  activePage = link.dataset.page;
  renderPage();
});
contentElement.addEventListener("click", (event) => {
  const categoryFilter = event.target.closest("[data-category-filter]");
  if (categoryFilter) {
    activeCategoryFilter = categoryFilter.dataset.categoryFilter;
    updateProductTable();
    return;
  }
  const pageLink = event.target.closest("[data-page]");
  if (pageLink) {
    event.preventDefault();
    activePage = pageLink.dataset.page;
    renderPage();
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  if (action.dataset.action === "add-product" && activeRole === "admin") openProductDialog();
  if (action.dataset.action === "edit-product" && activeRole === "admin") openProductDialog(getProduct(action.dataset.id));
  if (action.dataset.action === "delete-product" && activeRole === "admin") deleteProduct(action.dataset.id);
  if (action.dataset.action === "export-report") exportCsv();
});
contentElement.addEventListener("submit", (event) => {
  if (event.target.id === "transaction-form") handleTransaction(event);
});
contentElement.addEventListener("input", (event) => {
  if (event.target.id !== "product-search") return;
  productSearchQuery = event.target.value.trim();
  updateProductTable();
});
loginForm.addEventListener("submit", signIn);
loginRoleSelect.addEventListener("change", () => {
  updateLoginRoleForm();
  loginError.hidden = true;
});
document.getElementById("logout-button").addEventListener("click", signOut);
productForm.addEventListener("submit", handleProductSave);
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
document.querySelector(".dialog-cancel").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

seedCategorySamples();
restoreDemoSession();