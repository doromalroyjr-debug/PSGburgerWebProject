(function () {
  var CART_KEY = 'psb_cart';
  var DELIVERY = 50;

  function getCart() {
    try {
      var saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function render() {
    var cart = getCart();
    var listEl = document.getElementById('cartList');
    var emptyEl = document.getElementById('cartEmpty');
    var summaryEl = document.getElementById('cartSummary');

    listEl.innerHTML = '';

    if (cart.length === 0) {
      emptyEl.hidden = false;
      summaryEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    summaryEl.hidden = false;

    var subtotal = 0;
    for (var i = 0; i < cart.length; i++) {
      var item = cart[i];
      subtotal += item.price;
      var div = document.createElement('div');
      div.className = 'cart-item';
      div.dataset.index = i;
      div.innerHTML =
        '<img class="cart-item-img" src="' + (item.image || '') + '" alt="">' +
        '<div class="cart-item-info">' +
          '<div class="cart-item-name">' + item.name + '</div>' +
          '<div class="cart-item-price">₱' + item.price + '</div>' +
        '</div>' +
        '<button type="button" class="cart-item-remove" data-index="' + i + '">Remove</button>';
      listEl.appendChild(div);
    }

    listEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.cart-item-remove');
      if (!btn) return;
      var idx = parseInt(btn.dataset.index, 10);
      cart = getCart();
      cart.splice(idx, 1);
      saveCart(cart);
      render();
    });

    document.getElementById('subtotal').textContent = '₱' + subtotal;
    document.getElementById('delivery').textContent = '₱' + DELIVERY;
    document.getElementById('total').textContent = '₱' + (subtotal + DELIVERY);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();