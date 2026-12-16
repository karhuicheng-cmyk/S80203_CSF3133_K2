document.addEventListener('DOMContentLoaded', function () {
  let cart = [];

  const cartBadge = document.getElementById('cartBadge');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotalEl = document.getElementById('cartTotal');
  const toastEl = document.getElementById('cartToast');
  const toastMessage = document.getElementById('toastMessage');
  const cartToast = toastEl ? new bootstrap.Toast(toastEl) : null;

  // Update the navbar badge, modal list, and total price
  function updateCartUI() {
    cartBadge.textContent = cart.length;
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<li class="list-group-item text-muted">Your cart is currently empty.</li>';
      cartTotalEl.textContent = '0.00';
      return;
    }

    let total = 0;
    cart.forEach(function (item) {
      total += item.price;
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      li.innerHTML = '<span>' + item.name + '</span><strong>RM ' + item.price.toFixed(2) + '</strong>';
      cartItemsList.appendChild(li);
    });

    cartTotalEl.textContent = total.toFixed(2);
  }

  // Handle "Add to Cart" button clicks
  const addButtons = document.querySelectorAll('.add-to-cart');
  addButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const name = btn.getAttribute('data-name');
      const price = parseFloat(btn.getAttribute('data-price'));

      cart.push({ name: name, price: price });
      updateCartUI();

      if (cartToast) {
        toastMessage.textContent = name + ' (RM ' + price.toFixed(2) + ') added to cart!';
        cartToast.show();
      }
    });
  });

  // Handle "Clear Cart" button inside the modal
  const clearBtn = document.getElementById('clearCartBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      cart = [];
      updateCartUI();
    });
  }

  // Handle Contact Us form submission
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      contactSuccess.classList.remove('d-none');
      contactForm.reset();
    });
  }
});
