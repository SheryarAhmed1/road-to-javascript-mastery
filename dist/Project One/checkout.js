// Get cart from localStorage
const cart = JSON.parse(localStorage.getItem("cart")) || [];

// Select checkout elements
const checkoutForm = document.querySelector('#checkoutForm');
const orderItems = document.querySelector('#orderItems');

const summaryCount = document.querySelector('#summaryCount');
const summarySubtotal = document.querySelector('#summarySubtotal');
const deliveryFee = document.querySelector('#deliveryFee');
const summaryTotal = document.querySelector('#summaryTotal');

function renderOrderSummary() {
    orderItems.innerHTML = '';
    let totalItems = 0;
    let subtotal = 0;

    cart.forEach(function (product) {
        totalItems += product.quantity;
        subtotal += product.price * product.quantity;
        const item = document.createElement('div');
        item.className = 'flex items-center gap-3';
        item.innerHTML = `
            <img src="${product.image}"
                alt="${product.name}"
                class="w-16 h-16 rounded-lg object-contain bg-green-50 p-2">

            <div class="flex-1 min-w-0">
                <h3 class="font-semibold text-gray-800">
                    ${product.name}
                </h3>

                <p class="text-sm text-gray-500">
                    ${product.quantity} × $${product.price.toFixed(2)}
                </p>
            </div>

            <span class="font-semibold text-gray-800">
                $${(product.price * product.quantity).toFixed(2)}
            </span>
        `;
        orderItems.appendChild(item);
    });
    const shipping = cart.length > 0 ? 5 : 0;

    summaryCount.textContent = totalItems;
    summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
    deliveryFee.textContent = `$${shipping.toFixed(2)}`;
    summaryTotal.textContent = `$${(subtotal + shipping).toFixed(2)}`;
}

renderOrderSummary();

checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();
    // Check if cart is empty
    if (cart.length === 0) {
        alert('Your cart is empty! Please add products first.');
        return;
    }

    // Get customer details
    const customer = {
        name: document.querySelector('#fullName').value.trim(),
        phone: document.querySelector('#phone').value.trim(),
        email: document.querySelector('#email').value.trim(),
        city: document.querySelector('#city').value.trim(),
        address: document.querySelector('#address').value.trim(),
        instructions: document.querySelector('#instructions').value.trim(),
        payment: document.querySelector('input[name="payment"]:checked').value
    };

    // Calculate order total
    let subtotal = cart.reduce(function (total, product) {
        return total + (product.price * product.quantity);
    }, 0);

    let shipping = cart.length > 0 ? 5 : 0;

    // Create order object
    const order = {
        orderId: Date.now(),
        customer: customer,
        products: [...cart],
        subtotal: subtotal,
        shipping: shipping,
        total: subtotal + shipping,
        paymentMethod: 'Cash on Delivery',
        orderDate: new Date().toLocaleString()
    };

    // Get previous orders
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    localStorage.setItem('latestOrder', JSON.stringify(order));
    localStorage.removeItem('cart');

    checkoutForm.reset();

    window.location.href = 'order-confirmation.html';

    // Save new order
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    console.log(order);
    // alert('Customer information received successfully!');
});
