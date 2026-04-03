(function () {
  function getProductById(id) {
    return PRODUCTS.find(function (product) { return product.id === Number(id); });
  }

  function getQueryParam(key) {
    return new URLSearchParams(window.location.search).get(key);
  }

  function emptyState(message, buttonText, href) {
    return `<div class="empty-state"><p class="mb-3">${message}</p>${href ? `<a class="btn btn-dark rounded-pill px-4" href="${href}">${buttonText}</a>` : ""}</div>`;
  }

  function getImagePath(imagePath) {
    const base = UI.getBasePath();
    return `${base}${imagePath}`;
  }

  function renderProductImage(product, className) {
    return `<img src="${getImagePath(product.image)}" alt="${product.name}" class="${className}">`;
  }

  function productCard(product, basePath) {
    const isFavorite = Store.favorites().includes(product.id);
    return `
      <div class="col-md-6 col-xl-4">
        <article class="product-card">
          <div class="product-image">${renderProductImage(product, "product-asset")}</div>
          <div class="product-content">
            <div class="product-meta">
              <div>
                <span class="product-label">${product.category} - ${product.subcategory}</span>
                <h3>${product.name}</h3>
              </div>
              <span class="price-tag">${UI.formatPrice(product.price)}</span>
            </div>
            <p class="product-desc">${product.description}</p>
            <div class="product-actions">
              <a class="btn btn-dark rounded-pill" href="${basePath}pages/producto.html?id=${product.id}">Ver detalle</a>
              <button class="btn btn-outline-dark rounded-pill toggle-favorite" data-id="${product.id}">${isFavorite ? "Quitar favorito" : "Guardar"}</button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function renderHome() {
    const base = UI.getBasePath();
    const categories = [...new Set(PRODUCTS.map(function (product) { return product.category; }))];

    $("#home-categories").html(categories.map(function (category) {
      return `<div class="col-md-6 col-xl-3"><a class="category-card d-block" href="${base}pages/catalogo.html?category=${encodeURIComponent(category)}"><strong>${category}</strong><p>Descubre productos para ${category.toLowerCase()}.</p></a></div>`;
    }).join(""));

    $("#featured-products").html(PRODUCTS.filter(function (product) {
      return product.featured;
    }).slice(0, 3).map(function (product) {
      return productCard(product, base);
    }).join(""));
  }

  function buildCatalogFilters() {
    const categories = [...new Set(PRODUCTS.map(function (product) { return product.category; }))];
    const sizes = [...new Set(PRODUCTS.flatMap(function (product) { return product.sizes; }))].sort(function (a, b) { return a - b; });

    $("#category-filter").append(categories.map(function (category) { return `<option value="${category}">${category}</option>`; }).join(""));
    $("#size-filter").append(sizes.map(function (size) { return `<option value="${size}">${size}</option>`; }).join(""));

    const initialCategory = getQueryParam("category");
    if (initialCategory) {
      $("#category-filter").val(initialCategory);
    }
  }

  function filterProducts() {
    const search = ($("#search-input").val() || "").toLowerCase().trim();
    const category = $("#category-filter").val();
    const size = $("#size-filter").val();
    const price = $("#price-filter").val();
    const sort = $("#sort-filter").val();
    const base = UI.getBasePath();

    let filtered = PRODUCTS.filter(function (product) {
      const matchesSearch = !search || product.name.toLowerCase().includes(search) || product.subcategory.toLowerCase().includes(search);
      const matchesCategory = !category || product.category === category;
      const matchesSize = !size || product.sizes.includes(Number(size));
      let matchesPrice = true;

      if (price) {
        const parts = price.split("-").map(Number);
        matchesPrice = product.price >= parts[0] && product.price <= parts[1];
      }

      return matchesSearch && matchesCategory && matchesSize && matchesPrice;
    });

    if (sort === "price-asc") filtered.sort(function (a, b) { return a.price - b.price; });
    if (sort === "price-desc") filtered.sort(function (a, b) { return b.price - a.price; });
    if (sort === "name-asc") filtered.sort(function (a, b) { return a.name.localeCompare(b.name); });
    if (sort === "featured") filtered.sort(function (a, b) { return Number(b.featured) - Number(a.featured); });

    $("#catalog-results-text").text(`${filtered.length} producto(s) encontrados`);
    $("#catalog-products").html(filtered.length ? filtered.map(function (product) {
      return productCard(product, base);
    }).join("") : `<div class="col-12">${emptyState("No hay productos que coincidan con esos filtros.")}</div>`);
  }

  function renderProductDetail() {
    const product = getProductById(getQueryParam("id"));

    if (!product) {
      $("#product-detail").html(emptyState("No se encontro el producto solicitado.", "Volver al catalogo", "../pages/catalogo.html"));
      return;
    }

    $("#product-detail").html(`
      <div class="row g-4">
        <div class="col-lg-6">
          <section class="detail-gallery"><div class="detail-visual">${renderProductImage(product, "detail-asset")}</div></section>
        </div>
        <div class="col-lg-6">
          <section class="detail-panel">
            <span class="product-label">${product.category} - ${product.subcategory}</span>
            <h1 class="mt-2 mb-3">${product.name}</h1>
            <p class="price-tag mb-3">${UI.formatPrice(product.price)}</p>
            <p class="text-secondary">${product.description}</p>
            <div class="mt-4">
              <label class="form-label">Talla</label>
              <div class="option-pills" id="size-options">
                ${product.sizes.map(function (size, index) { return `<button class="option-pill ${index === 0 ? "active" : ""}" type="button" data-size="${size}">${size}</button>`; }).join("")}
              </div>
            </div>
            <div class="mt-4">
              <label class="form-label">Color</label>
              <div class="option-pills" id="color-options">
                ${product.colors.map(function (color, index) { return `<button class="option-pill ${index === 0 ? "active" : ""}" type="button" data-color="${color}">${color}</button>`; }).join("")}
              </div>
            </div>
            <div class="mt-4">
              <label class="form-label" for="product-quantity">Cantidad</label>
              <input id="product-quantity" class="form-control qty-control" type="number" min="1" value="1">
            </div>
            <div class="d-flex flex-wrap gap-2 mt-4">
              <button class="btn btn-dark rounded-pill px-4" id="add-to-cart" data-id="${product.id}">Agregar al carrito</button>
              <button class="btn btn-outline-dark rounded-pill px-4 toggle-favorite" data-id="${product.id}">Guardar en favoritos</button>
            </div>
          </section>
        </div>
      </div>
    `);
  }

  function addToCart(productId, quantity, size, color) {
    const product = getProductById(productId);
    const cart = Store.cart();
    const existing = cart.find(function (item) { return item.productId === product.id && item.size === size && item.color === color; });

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ productId: product.id, name: product.name, price: product.price, size: size, color: color, quantity: quantity, image: product.image });
    }

    Store.saveCart(cart);
    UI.updateCounters();
    UI.showToast("Producto agregado al carrito");
  }

  function toggleFavorite(productId) {
    const favorites = Store.favorites();
    const exists = favorites.includes(productId);
    Store.saveFavorites(exists ? favorites.filter(function (id) { return id !== productId; }) : favorites.concat(productId));
    UI.updateCounters();
    UI.showToast(exists ? "Producto quitado de favoritos" : "Producto guardado en favoritos");

    if ($("body").data("page") === "catalogo") filterProducts();
    if ($("body").data("page") === "favoritos") renderFavorites();
  }

  function renderCart() {
    const cart = Store.cart();
    if (!cart.length) {
      $("#cart-items").html(emptyState("Tu carrito esta vacio.", "Explorar catalogo", "../pages/catalogo.html"));
      $("#cart-summary").html("");
      return;
    }

    $("#cart-items").html(cart.map(function (item, index) {
      return `
        <article class="cart-card mb-3">
          <div class="cart-item">
            <div class="cart-thumb"><img src="${getImagePath(item.image)}" alt="${item.name}" class="cart-asset"></div>
            <div class="cart-item-body">
              <div class="cart-item-main">
                <div class="cart-item-copy">
                  <span class="cart-item-label">Producto deportivo</span>
                  <h3 class="cart-item-title">${item.name}</h3>
                  <p class="cart-item-meta">Talla ${item.size} - ${item.color}</p>
                  <p class="cart-item-price">${UI.formatPrice(item.price)}</p>
                </div>
                <div class="cart-item-controls">
                  <label class="cart-control-label" for="cart-qty-${index}">Cantidad</label>
                  <input id="cart-qty-${index}" class="form-control qty-control cart-qty-input" type="number" min="1" value="${item.quantity}" data-index="${index}">
                  <button class="btn btn-outline-dark rounded-pill remove-cart-item" data-index="${index}">Eliminar</button>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join(""));

    const total = cart.reduce(function (acc, item) { return acc + item.price * item.quantity; }, 0);
    $("#cart-summary").html(`<aside class="summary-card cart-summary-card"><h2 class="h4 mb-4">Resumen</h2><div class="summary-line"><span>Productos</span><span>${cart.length}</span></div><div class="summary-line"><span>Subtotal</span><span>${UI.formatPrice(total)}</span></div><div class="summary-line"><span>Envio</span><span>Gratis</span></div><div class="summary-line summary-total"><span>Total</span><span>${UI.formatPrice(total)}</span></div><a class="btn btn-dark w-100 rounded-pill mt-3" href="../pages/checkout.html">Ir al checkout</a></aside>`);
  }

  function renderFavorites() {
    const items = PRODUCTS.filter(function (product) { return Store.favorites().includes(product.id); });
    const base = UI.getBasePath();
    $("#favorite-products").html(items.length ? items.map(function (product) {
      return productCard(product, base);
    }).join("") : `<div class="col-12">${emptyState("Aun no guardaste productos como favoritos.", "Ir al catalogo", "../pages/catalogo.html")}</div>`);
  }

  function renderCheckout() {
    const cart = Store.cart();
    if (!cart.length) {
      $("#checkout-summary").html(emptyState("Necesitas agregar productos antes de comprar.", "Ir al catalogo", "../pages/catalogo.html"));
      $("#checkout-form").hide();
      return;
    }

    const total = cart.reduce(function (acc, item) { return acc + item.price * item.quantity; }, 0);
    $("#checkout-summary").html(`<aside class="summary-card"><h2 class="h4 mb-4">Resumen del pedido</h2>${cart.map(function (item) { return `<div class="summary-line"><span>${item.name} x${item.quantity}</span><span>${UI.formatPrice(item.price * item.quantity)}</span></div>`; }).join("")}<div class="summary-line summary-total mt-3"><span>Total</span><span>${UI.formatPrice(total)}</span></div></aside>`);
  }

  function bindEvents() {
    $(document).on("click", ".toggle-favorite", function () { toggleFavorite(Number($(this).data("id"))); });
    $(document).on("click", ".option-pill", function () { $(this).siblings().removeClass("active"); $(this).addClass("active"); });
    $(document).on("click", "#add-to-cart", function () {
      addToCart(Number($(this).data("id")), Math.max(1, Number($("#product-quantity").val()) || 1), $("#size-options .option-pill.active").data("size"), $("#color-options .option-pill.active").data("color"));
    });
    $("#search-input, #category-filter, #size-filter, #price-filter, #sort-filter").on("input change", function () { filterProducts(); });
    $("#clear-filters").on("click", function () {
      $("#search-input").val("");
      $("#category-filter").val("");
      $("#size-filter").val("");
      $("#price-filter").val("");
      $("#sort-filter").val("featured");
      filterProducts();
    });
    $(document).on("change", ".cart-qty-input", function () {
      const cart = Store.cart();
      const index = Number($(this).data("index"));
      cart[index].quantity = Math.max(1, Number($(this).val()) || 1);
      Store.saveCart(cart);
      UI.updateCounters();
      renderCart();
    });
    $(document).on("click", ".remove-cart-item", function () {
      const next = Store.cart().filter(function (_, idx) { return idx !== Number($(this).data("index")); }.bind(this));
      Store.saveCart(next);
      UI.updateCounters();
      renderCart();
      UI.showToast("Producto eliminado del carrito");
    });
    $("#checkout-form").on("submit", function (event) {
      event.preventDefault();
      const cart = Store.cart();
      const orders = Store.orders();
      const total = cart.reduce(function (acc, item) { return acc + item.price * item.quantity; }, 0);

      orders.push({
        orderId: `ORD-${String(orders.length + 1).padStart(3, "0")}`,
        date: new Date().toISOString().slice(0, 10),
        customer: {
          name: $("#customer-name").val().trim(),
          phone: $("#customer-phone").val().trim(),
          address: $("#customer-address").val().trim(),
          city: $("#customer-city").val().trim(),
          payment: $("#customer-payment").val()
        },
        items: cart,
        total: total,
        status: "confirmado"
      });

      Store.saveOrders(orders);
      Store.saveCart([]);
      UI.updateCounters();
      this.reset();
      $("#checkout-form").hide();
      $("#checkout-summary").html(`<div class="summary-card"><strong>Pedido confirmado</strong><p class="mt-2 mb-3 text-secondary">Tu compra fue registrada en localStorage y el carrito fue vaciado correctamente.</p><a class="btn btn-dark rounded-pill px-4" href="../pages/catalogo.html">Seguir comprando</a></div>`);
      UI.showToast("Compra confirmada y guardada localmente");
    });
  }

  $(function () {
    UI.buildHeader();
    UI.buildFooter();

    const page = $("body").data("page");
    if (page === "home") renderHome();
    if (page === "catalogo") { buildCatalogFilters(); filterProducts(); }
    if (page === "producto") renderProductDetail();
    if (page === "carrito") renderCart();
    if (page === "favoritos") renderFavorites();
    if (page === "checkout") renderCheckout();

    bindEvents();
  });
})();
