(function () {
  function getBasePath() {
    return $("body").data("base-path") || "";
  }

  function buildHeader() {
    const base = getBasePath();
    const cartCount = Store.cart().reduce(function (acc, item) { return acc + item.quantity; }, 0);
    const favoriteCount = Store.favorites().length;

    $("#site-header").html(`
      <header class="sticky-top navbar-shell">
        <nav class="navbar navbar-expand-lg">
          <div class="container py-2">
            <a class="navbar-brand brand-mark" href="${base}index.html">NikeStyle Local</a>
            <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="mainNav">
              <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-3">
                <li class="nav-item"><a class="nav-link" href="${base}index.html">Inicio</a></li>
                <li class="nav-item"><a class="nav-link" href="${base}pages/catalogo.html">Catalogo</a></li>
                <li class="nav-item"><a class="nav-link" href="${base}pages/checkout.html">Checkout</a></li>
                <li class="nav-item"><a class="nav-link nav-icon" href="${base}pages/favoritos.html">Favoritos <span class="nav-count" id="favorites-count">${favoriteCount}</span></a></li>
                <li class="nav-item"><a class="nav-link nav-icon" href="${base}pages/carrito.html">Carrito <span class="nav-count" id="cart-count">${cartCount}</span></a></li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
    `);
  }

  function buildFooter() {
    $("#site-footer").html(`
      <footer class="footer-shell mt-5 py-4">
        <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p class="mb-0">NikeStyle Local MVP. Ecommerce frontend con localStorage.</p>
          <p class="mb-0 text-secondary">HTML, CSS, JavaScript, jQuery y Bootstrap</p>
        </div>
      </footer>
      <div class="toast-zone" id="toast-zone"></div>
    `);
  }

  function showToast(message) {
    const toastId = `toast-${Date.now()}`;
    $("#toast-zone").append(`<div class="toast-card" id="${toastId}">${message}</div>`);
    setTimeout(function () {
      $(`#${toastId}`).fadeOut(300, function () {
        $(this).remove();
      });
    }, 2200);
  }

  function formatPrice(value) {
    return `Bs. ${Number(value).toFixed(0)}`;
  }

  function updateCounters() {
    $("#cart-count").text(Store.cart().reduce(function (acc, item) { return acc + item.quantity; }, 0));
    $("#favorites-count").text(Store.favorites().length);
  }

  window.UI = { getBasePath: getBasePath, buildHeader: buildHeader, buildFooter: buildFooter, showToast: showToast, formatPrice: formatPrice, updateCounters: updateCounters };
})();
