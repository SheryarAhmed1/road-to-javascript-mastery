const latestOrder = JSON.parse(localStorage.getItem('latestOrder'));

console.log(latestOrder);
document.querySelector('#orderId').textContent = latestOrder.orderId;
document.querySelector('#customerName').textContent = latestOrder.customer.name;
document.querySelector('#orderTotal').textContent = `$${latestOrder.total.toFixed(2)}`;
document.querySelector('#paymentMethod').textContent = latestOrder.paymentMethod;