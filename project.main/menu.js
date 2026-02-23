(function () {
  var CART_KEY = 'psb_cart';
  var DELIVERY_CHARGE = 50;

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
    updateCartCount();
  }

  function updateCartCount() {
    var cart = getCart();
    var el = document.getElementById('cartCount');
    if (el) {
      el.textContent = cart.length ? '(' + cart.length + ')' : '';
    }
  }

  function getEl(id) {
    return document.getElementById(id);
  }

  function parsePrice(price) {
    return Number(price) || 0;
  }

  function openChoiceModal(name, price, image) {
    getEl('choiceModalItem').textContent = name;
    getEl('choiceModalPrice').textContent = '₱' + price;
    var img = getEl('choiceModalImg');
    img.src = image || '';
    img.alt = name;
    getEl('choiceModal').classList.add('open');
    getEl('choiceModal').setAttribute('aria-hidden', 'false');
  }

  function closeChoiceModal() {
    getEl('choiceModal').classList.remove('open');
    getEl('choiceModal').setAttribute('aria-hidden', 'true');
  }

  function addToCart(name, price, image) {
    var cart = getCart();
    cart.push({ name: name, price: parsePrice(price), image: image || '' });
    saveCart(cart);
  }

  function onProductClick(ev) {
    var card = ev.currentTarget;
    var name = card.getAttribute('data-name');
    var price = card.getAttribute('data-price');
    var image = card.getAttribute('data-image') || '';
    if (!name || price === null) return;
    openChoiceModal(name, price, image);

    var addBtn = getEl('btnAddToCart');
    var payBtn = getEl('btnProceedToPayment');

    function unbind() {
      addBtn.removeEventListener('click', onAdd);
      payBtn.removeEventListener('click', onPay);
    }

    function onAdd() {
      addToCart(name, parsePrice(price), image);
      unbind();
      closeChoiceModal();
    }

    function onPay() {
      addToCart(name, parsePrice(price), image);
      unbind();
      closeChoiceModal();
      window.location.href = 'orders.html';
    }

    addBtn.addEventListener('click', onAdd);
    payBtn.addEventListener('click', onPay);
  }

  function init() {
    updateCartCount();
    var items = document.querySelectorAll('.product-item');
    for (var i = 0; i < items.length; i++) {
      items[i].addEventListener('click', onProductClick);
    }
    if (getEl('closeChoiceModal')) {
      getEl('closeChoiceModal').addEventListener('click', closeChoiceModal);
    }
    if (getEl('choiceModal')) {
      getEl('choiceModal').addEventListener('click', function (ev) {
        if (ev.target === getEl('choiceModal')) closeChoiceModal();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();