(function () {
  const KEYS = { cart: "nike_mvp_cart", favorites: "nike_mvp_favorites", orders: "nike_mvp_orders" };

  function normalizeImagePath(path) {
    if (typeof path !== "string") return path;
    return path.replace(/product-(\d+)\.svg$/i, "product-$1.png");
  }

  function normalizeCartItems(items) {
    return items.map(function (item) {
      return Object.assign({}, item, {
        image: normalizeImagePath(item.image)
      });
    });
  }

  function read(key) {
    try {
      var parsed = JSON.parse(localStorage.getItem(key)) || [];
      if (key === KEYS.cart) {
        parsed = normalizeCartItems(parsed);
      }
      return parsed;
    } catch (error) {
      return [];
    }
  }

  function write(key, value) {
    if (key === KEYS.cart) {
      value = normalizeCartItems(value);
    }
    localStorage.setItem(key, JSON.stringify(value));
  }

  window.Store = {
    keys: KEYS,
    cart: function () { return read(KEYS.cart); },
    favorites: function () { return read(KEYS.favorites); },
    orders: function () { return read(KEYS.orders); },
    saveCart: function (items) { write(KEYS.cart, items); },
    saveFavorites: function (items) { write(KEYS.favorites, items); },
    saveOrders: function (items) { write(KEYS.orders, items); }
  };
})();
