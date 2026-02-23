(function () {
  var ORDER_KEY = 'psb_order';
  var API_URL = 'http://localhost:5000/api';

  
  function getOrder() {
    try {
      var saved = sessionStorage.getItem(ORDER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  }

  function formatDate() {
    var d = new Date();
    var pad = function (n) { return n < 10 ? '0' + n : n; };
    var h = d.getHours();
    var ampm = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + h + ':' + pad(d.getMinutes()) + ampm;
  }

  function receiptNumber() {
    var n = Math.floor(Math.random() * 9999999) + 1;
    return '#' + String(n).padStart(7, '0');
  }

  function formatPayment(payment) {
    if (!payment) return [];
    var method = payment.method;
    var lines = [];
    if (method === 'card') {
      lines.push('Card: ' + (payment.cardNumber ? maskCard(payment.cardNumber) : '—'));
      lines.push('Name: ' + (payment.cardName || '—'));
    } else if (method === 'gcash') {
      lines.push('GCash: ' + (payment.number || '—'));
      lines.push('Account: ' + (payment.name || '—'));
    } else if (method === 'paymaya') {
      lines.push('PayMaya: ' + (payment.number || '—'));
      lines.push('Account: ' + (payment.name || '—'));
    }
    return lines;
  }

  function maskCard(num) {
    if (!num || num.length < 8) return num;
    return num.slice(0, 4) + ' **** **** ' + num.slice(-4);
  }

  function methodLabel(method) {
    if (method === 'card') return 'Card';
    if (method === 'gcash') return 'GCash';
    if (method === 'paymaya') return 'PayMaya';
    return method || '';
  }

  function aggregateCart(cart) {
    var map = {};
    for (var i = 0; i < cart.length; i++) {
      var item = cart[i];
      if (!map[item.name]) {
        map[item.name] = { name: item.name, price: item.price, qty: 0 };
      }
      map[item.name].qty += 1;
    }
    var arr = [];
    for (var k in map) arr.push(map[k]);
    return arr;
  }

  function render() {
    var order = getOrder();
    var container = document.getElementById('receiptContent');

    if (!order || !order.cart || order.cart.length === 0) {
      container.innerHTML = '<div class="receipt-empty"><p>No order data found.</p></div>';
      return;
    }

    var items = aggregateCart(order.cart);
    var subtotal = order.subtotal || 0;
    var delivery = order.delivery || 50;
    var total = order.total || (subtotal + delivery);
    var receiptId = receiptNumber();
    var dateStr = formatDate();

    var html = '';

    /* Header: logo upper left + business info */
    html += '<div class="receipt-header">';
    html += '<div class="receipt-logo"><img src="pictures/logo.png" alt="PSB Burgers"></div>';
    html += '<div class="receipt-business">';
    html += '<div class="receipt-business-name">PrimeStack Burgers</div>';
    html += '<div class="receipt-business-address">Main Street, Manila, Philippines</div>';
    html += '<div class="receipt-meta">Receipt: ' + receiptId + '</div>';
    html += '<div class="receipt-meta">Date: ' + dateStr + '</div>';
    html += '</div>';
    html += '</div>';

    html += '<div class="receipt-divider"></div>';

    /* Table: Description | Qty | U/Price | Total */
    html += '<table class="receipt-table">';
    html += '<thead><tr>';
    html += '<th>Description</th><th>Qty</th><th>U/Price</th><th>Total</th>';
    html += '</tr></thead><tbody>';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var lineTotal = it.price * it.qty;
      html += '<tr>';
      html += '<td>' + it.name + '</td>';
      html += '<td>' + it.qty + '</td>';
      html += '<td>₱' + it.price + '</td>';
      html += '<td>₱' + lineTotal + '</td>';
      html += '</tr>';
    }
    html += '</tbody></table>';

    html += '<div class="receipt-divider"></div>';

    /* Summary: Sub Total, Delivery, Total (in peso) */
    html += '<div class="receipt-summary">';
    html += '<div class="receipt-summary-row"><span>Sub Total:</span><span>₱' + subtotal + '</span></div>';
    html += '<div class="receipt-summary-row"><span>Delivery:</span><span>₱' + delivery + '</span></div>';
    html += '<div class="receipt-summary-row receipt-summary-total"><span>Total:</span><span>₱' + total + '</span></div>';
    html += '</div>';

    /* Payment info */
    if (order.payment) {
      html += '<div class="receipt-payment-section">';
      html += '<div class="method">Payment: ' + methodLabel(order.payment.method) + '</div>';
      var payLines = formatPayment(order.payment);
      for (var j = 0; j < payLines.length; j++) {
        html += '<div>' + payLines[j] + '</div>';
      }
      html += '</div>';
    }

    /* Thank you footer */
    html += '<div class="receipt-footer">Thank you for shopping with us!</div>';

    container.innerHTML = html;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();