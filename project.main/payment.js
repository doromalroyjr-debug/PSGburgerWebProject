(function () {
  var CART_KEY = 'psb_cart';
  var ORDER_KEY = 'psb_order'; // receipt page reads this: { cart, payment, total }
  var DELIVERY = 50;
   var API_URL = 'http://localhost:5000/api';

  function getCart() {
    try {
      var saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  function getTotal() {
    var cart = getCart();
    var sum = 0;
    for (var i = 0; i < cart.length; i++) sum += cart[i].price;
    return sum + DELIVERY;
  }

  function showFields(method) {
    document.getElementById('cardFields').hidden = method !== 'card';
    document.getElementById('gcashFields').hidden = method !== 'gcash';
    document.getElementById('paymayaFields').hidden = method !== 'paymaya';
  }

  function collectPaymentData(form) {
    var method = form.method.value;
    var data = { method: method };

    if (method === 'card') {
      data.cardNumber = (form.cardNumber && form.cardNumber.value) || '';
      data.cardName = (form.cardName && form.cardName.value) || '';
      data.cardExpiry = (form.cardExpiry && form.cardExpiry.value) || '';
      data.cardCvv = (form.cardCvv && form.cardCvv.value) || '';
    } else if (method === 'gcash') {
      data.number = (form.gcashNumber && form.gcashNumber.value) || '';
      data.name = (form.gcashName && form.gcashName.value) || '';
    } else if (method === 'paymaya') {
      data.number = (form.paymayaNumber && form.paymayaNumber.value) || '';
      data.name = (form.paymayaName && form.paymayaName.value) || '';
    }
    return data;
  }

  function init() {
    var cart = getCart();
    if (cart.length === 0) {
      window.location.href = 'orders.html';
      return;
    }

    document.getElementById('paymentTotal').textContent = '₱' + getTotal();

    var methodSelect = document.getElementById('paymentMethod');
    methodSelect.addEventListener('change', function () {
      showFields(this.value);
    });

    var form = document.getElementById('paymentForm');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var method = form.method.value;
      if (!method) return;

      showFields(method);
      var payment = collectPaymentData(form);
      var order = {
        cart: getCart(),
        payment: payment,
        total: getTotal(),
        delivery: DELIVERY,
        subtotal: getTotal() - DELIVERY
      };

      // Store order locally and redirect to receipt. Saving to database
      // will be handled on the receipt page after the receipt is shown.
      sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
      localStorage.removeItem(CART_KEY);
      window.location.href = 'receipt.html';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();