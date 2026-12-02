// 1. SELECT HTML ELEMENTS
const container = document.querySelector('#container');
const input = document.querySelector('#input');
const inpBtn = document.querySelector('#inpBtn');

const allBtn = document.querySelector('#allBtn');
const vegetablesBtn = document.querySelector('#vegetablesBtn');
const fruitsBtn = document.querySelector('#fruitsBtn');

const lowToHigh = document.querySelector('#lowToHighBtn');
const highToLow = document.querySelector('#highToLowBtn');
const sortBtn = document.querySelector('#sortBtn');

// Header cart elements
const totalItems = document.querySelector('#totalItems');
const totalCount = document.querySelector('#totalCount');

// Sidebar cart elements
const cartContainer = document.querySelector('#cartContainer');
const cartCount = document.querySelector('#cartCount');
const cartTotal = document.querySelector('#cartTotal');


// ==========================================
// 2. PRODUCTS ARRAY
// ==========================================

const products = [
    {
        id: 1,
        name: 'Tomato',
        price: 14.99,
        category: 'vegetables',
        image: '../assets/tomato.jpg'
    },
    {
        id: 2,
        name: 'Coriandor',
        price: 1.99,
        category: 'vegetables',
        image: '../assets/coriender.jpg'
    },
    {
        id: 3,
        name: 'Watermelon',
        price: 17.99,
        category: 'fruits',
        image: '../assets/water meelon.jpg'
    },
    {
        id: 4,
        name: 'Apple',
        price: 12.00,
        category: 'fruits',
        image: '../assets/apple.jpg'
    },
    {
        id: 5,
        name: 'Orange',
        price: 22.00,
        category: 'fruits',
        image: '../assets/orange.jpg'
    },
    {
        id: 6,
        name: 'Banana',
        price: 25.00,
        category: 'fruits',
        image: '../assets/banana.jpg'
    },
    {
        id: 7,
        name: 'Chilli',
        price: 1.49,
        category: 'vegetables',
        image: '../assets/chelee.jpg'
    },
    {
        id: 8,
        name: 'Cabbage',
        price: 9.99,
        category: 'vegetables',
        image: '../assets/cabage.jpg'
    }
];

// 3. CART ARRAY
const cart = [];

// 4. ADD TO CART
function addToCart(product) {
    const existingProduct = cart.find(function (item) {
        return item.id === product.id;
    });
    if (existingProduct) {
        // Product already exists
        existingProduct.quantity++;

    } else {
        // First time adding product
        cart.push({
            ...product,
            quantity: 1
        });
    }
    updateCart();
}

// 5. UPDATE CART
function updateCart() {
    renderCart();
    updateCartSummary();

}

// 6. CART SUMMARY
function updateCartSummary() {

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(function (item) {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    // Header updates
    document.querySelector('#totalItems').textContent = totalItems;
    document.querySelector('#totalCount').textContent =
        `$${totalPrice.toFixed(2)}`;

    // Sidebar updates
    cartCount.textContent = totalItems;
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

}

// 7. RENDER CART
function renderCart() {
    cartContainer.innerHTML = '';

    // Empty cart
    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center
                py-10 text-center">

                <p class="text-5xl mb-3">🛒</p>

                <h3 class="text-lg font-bold text-gray-700">
                    Your cart is empty
                </h3>

                <p class="text-sm text-gray-500 mt-1">
                    Add fresh products to your cart.
                </p>

            </div>
        `;

        return;
    }

    // Render every cart item
    cart.forEach(function (item) {

        // Main cart item
        const cartItem = document.createElement('div');
        cartItem.className =
            'flex items-start gap-3 border-b border-gray-100 py-4';

        // Product Image
        const img = document.createElement('img');

        img.src = item.image;
        img.alt = item.name;

        img.className =
            'w-16 h-16 shrink-0 object-contain rounded-lg bg-gray-50 p-1';

            // Product Information
        const info = document.createElement('div');

        info.className = 'flex-1 min-w-0';

        // Product Name
        const title = document.createElement('h3');
        title.className =
            'font-semibold text-sm text-gray-800 break-words';
        title.textContent = item.name;

        // Product Price
        const price = document.createElement('p');

        price.className = 'text-xs text-gray-500 mt-1';
        price.textContent =
            `$${item.price.toFixed(2)} each`;

        // Quantity Wrapper
        const quantityWrapper = document.createElement('div');

        quantityWrapper.className =
            'flex items-center gap-3 mt-3';

        // Decrease Button
        const decreaseBtn = document.createElement('button');
        decreaseBtn.textContent = '-';
        decreaseBtn.className =
            'w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 font-bold';

        // Quantity Text
        const quantity = document.createElement('span');

        quantity.textContent = item.quantity;

        quantity.className = 'font-semibold text-sm';


        // Increase Button
        const increaseBtn = document.createElement('button');

        increaseBtn.textContent = '+';

        increaseBtn.className =
            'w-7 h-7 rounded-md bg-green-600 hover:bg-green-700 text-white font-bold';

        // Increase Quantity
        increaseBtn.addEventListener('click', function () {

            item.quantity++;

            updateCart();

        });

        // Decrease Quantity
        decreaseBtn.addEventListener('click', function () {

            if (item.quantity > 1) {

                item.quantity--;

            } else {

                cart.splice(cart.indexOf(item), 1);

            }

            updateCart();

        });

        quantityWrapper.append(
            decreaseBtn,
            quantity,
            increaseBtn
        );

        // Append Product Information
        info.append(
            title,
            price,
            quantityWrapper
        );

        // Product Subtotal
        const subtotal = document.createElement('p');

        subtotal.className =
            'text-xs font-bold text-gray-800 whitespace-nowrap';

        subtotal.textContent =
            `$${(item.price * item.quantity).toFixed(2)}`;

        // Remove Button
        const removeBtn = document.createElement('button');

        removeBtn.textContent = '✕';
        removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
        removeBtn.className =
            'text-red-500 hover:text-red-700 font-bold text-sm';

        // Remove Product
        removeBtn.addEventListener('click', function () {

            const index = cart.indexOf(item);
            cart.splice(index, 1);
            updateCart();

        });

        // Final Cart Item Structure
        cartItem.append(
            img,
            info,
            subtotal,
            removeBtn
        );

        cartContainer.appendChild(cartItem);
    });

}

// 8. PRODUCT RENDERING
function productRendering(list) {

    container.innerHTML = '';

    // No products found
    if (list.length === 0) {
        container.innerHTML = `
            <p class="col-span-full text-center text-gray-500
                p-10 text-lg">

                No products found!

            </p>
        `;

        return;
    }

    list.forEach(function (val) {
        // Product Card
        const card = document.createElement('div');

        card.className =
            'rounded-xl flex flex-col justify-between items-center p-4 sm:p-5 border border-gray-100 shadow-sm hover:shadow-lg transition duration-200';

        // Product Image
        const img = document.createElement('img');

        img.src = val.image;
        img.alt = val.name;

        img.className =
            'w-full h-44 sm:h-52 object-contain mb-4';


        // Product Information
        const innerDiv = document.createElement('div');

        innerDiv.className =
            'w-full flex justify-between items-center gap-3';

        // Product Name
        const title = document.createElement('span');

        title.className =
            'text-gray-700 font-semibold text-sm sm:text-base';
        title.textContent = val.name;

        // Product Price
        const price = document.createElement('span');

        price.className = 'font-bold text-gray-800';

        price.textContent = `$${val.price.toFixed(2)}`;


        // Add to Cart Button
        const addBtn = document.createElement('button');

        addBtn.type = 'button';

        addBtn.className = 'shrink-0 w-10 h-10 flex items-center justify-center rounded-lg hover:bg-green-100 transition';

        // Shopping Bag Image
        const bagImg = document.createElement('img');

        bagImg.src = '../assets/shopping-bag (1).png';
        bagImg.alt = 'Add to Cart';

        bagImg.className = 'w-7 h-7 object-contain';
        addBtn.appendChild(bagImg);

        // Add Product to Cart
        addBtn.addEventListener('click', function () {
            addToCart(val);
        });

        innerDiv.append(
            title,
            price,
            addBtn
        );
        card.append(
            img,
            innerDiv
        );
        container.appendChild(card);
    });

}

// 9. SEARCH, CATEGORY AND SORTING
let selectedCategory = 'all';
let selectedSort = 'default';

function updateProducts() {
    // Copy original products
    let result = [...products];

    // Search Filtering
    const searchInp = input.value.trim().toLowerCase();
    result = result.filter(function (item) {
        return item.name.toLowerCase().includes(searchInp);

    });

    // Category Filtering
    if (selectedCategory !== 'all') {
        result = result.filter(function (item) {
            return item.category === selectedCategory;
        });

    }

    // Sorting
    if (selectedSort === 'lowToHigh') {

        result.sort(function (a, b) {
            return a.price - b.price;

        });
    }
    else if (selectedSort === 'highToLow') {
        result.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    // Render Final Products
    productRendering(result);

}

// 10. CATEGORY BUTTON ACTIVE STATE
function setActiveCategoryButton(activeBtn) {
    const filterButtons = [
        allBtn,
        vegetablesBtn,
        fruitsBtn
    ];

    filterButtons.forEach(function (btn) {
        if (btn === activeBtn) {

            btn.classList.remove('bg-gray-100', 'text-gray-700');

            btn.classList.add('bg-green-600', 'text-white');
        } else {
            btn.classList.remove('bg-green-600', 'text-white');
            btn.classList.add('bg-gray-100', 'text-gray-700');
        }
    });
}

// 11. EVENT LISTENERS

// Search while typing
input.addEventListener('input', updateProducts);

// Search Button
inpBtn.addEventListener('click', updateProducts);

// Search on Enter
input.addEventListener('keydown', function (evt) {
    if (evt.key === 'Enter') {
        updateProducts();
    }
});

// All Products
allBtn.addEventListener('click', function () {
    selectedCategory = 'all';
    setActiveCategoryButton(allBtn);
    updateProducts();
});

// Vegetables
vegetablesBtn.addEventListener('click', function () {
    selectedCategory = 'vegetables';
    setActiveCategoryButton(vegetablesBtn);
    updateProducts();
});

// Fruits
fruitsBtn.addEventListener('click', function () {
    selectedCategory = 'fruits';
    setActiveCategoryButton(fruitsBtn);
    updateProducts();
});

// Low to High
lowToHigh.addEventListener('click', function () {
    selectedSort = 'lowToHigh';
    sortBtn.textContent = 'Sorted: Low to High';
    updateProducts();
});

// High to Low
highToLow.addEventListener('click', function () {
    selectedSort = 'highToLow';
    sortBtn.textContent = 'Sorted: High to Low';
    updateProducts();
});

// 12. KEYBOARD SHORTCUT
document.addEventListener('keyup', function (evt) {
    const activeTag = document.activeElement.tagName;
    if (
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA'
    ) {
        return;
    }
    if (evt.key === '/') {
        evt.preventDefault();
        input.focus();
    }
});

// 13. INITIAL PAGE RENDERING

productRendering(products);

renderCart();

updateCartSummary();