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

//Prduct detail modal
const productModal = document.querySelector('#productModal');
const closeModal = document.querySelector('#closeModal');

const modalImage = document.querySelector('#modalImage');
const modalName = document.querySelector('#modalName');
const modalCategory = document.querySelector('#modalCategory');
const modalPrice = document.querySelector('#modalPrice');
const modalDescription = document.querySelector('#modalDescription');

const modalAddToCart = document.querySelector('#modalAddToCart');
const checkoutBtn = document.querySelector('#checkoutBtn');

// 2. PRODUCTS ARRAY
const products = [
    {
        id: 1,
        name: 'Tomato',
        price: 14.99,
        category: 'vegetables',
        image: '../assets/tomato.jpg',
        description: 'Fresh and juicy tomatoes, perfect for daily cooking.'
    },
    {
        id: 2,
        name: 'Coriandor',
        price: 1.99,
        category: 'vegetables',
        image: '../assets/coriender.jpg',
        description: 'Fragrant green coriander leaves to garnish any dish.'
    },
    {
        id: 3,
        name: 'Watermelon',
        price: 17.99,
        category: 'fruits',
        image: '../assets/water meelon.jpg',
        description: 'Sweet and hydrating watermelon, ideal for hot days.'
    },
    {
        id: 4,
        name: 'Apple',
        price: 12.00,
        category: 'fruits',
        image: '../assets/apple.jpg',
        description: 'Crisp and sweet red apples, great for healthy snacking.'
    },
    {
        id: 5,
        name: 'Orange',
        price: 22.00,
        category: 'fruits',
        image: '../assets/orange.jpg',
        description: 'Tangy and juicy oranges packed with natural vitamin C.'
    },
    {
        id: 6,
        name: 'Banana',
        price: 25.00,
        category: 'fruits',
        image: '../assets/banana.jpg',
        description: 'Ripe and creamy bananas for an instant energy boost.'
    },
    {
        id: 7,
        name: 'Chilli',
        price: 1.49,
        category: 'vegetables',
        image: '../assets/chelee.jpg',
        description: 'Fiery green chillies to add a bold kick to your meals.'
    },
    {
        id: 8,
        name: 'Cabbage',
        price: 11.99,
        category: 'vegetables',
        image: '../assets/cabage.jpg',
        description: 'Crunchy farm-fresh cabbage, ideal for salads and stir-fries.'
    }

];

// 3. CART ARRAY
const cart = JSON.parse(localStorage.getItem("cart")) || [];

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
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

// 5. UPDATE CART
function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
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
    document.querySelector('#totalCount').textContent = `$${totalPrice.toFixed(2)}`;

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
        cartItem.className = 'flex items-start gap-3 border-b border-gray-100 py-4';

        // Product Image
        const img = document.createElement('img');

        img.src = item.image;
        img.alt = item.name;

        img.className = 'w-16 h-16 shrink-0 object-contain rounded-lg bg-gray-50 p-1';

        // Product Information
        const info = document.createElement('div');

        info.className = 'flex-1 min-w-0';

        // Product Name
        const title = document.createElement('h3');
        title.className = 'font-semibold text-sm text-gray-800 break-words';
        title.textContent = item.name;

        // Product Price
        const price = document.createElement('p');

        price.className = 'text-xs text-gray-500 mt-1';
        price.textContent = `$${item.price.toFixed(2)} each`;

        // Quantity Wrapper
        const quantityWrapper = document.createElement('div');

        quantityWrapper.className = 'flex items-center gap-3 mt-3';

        // Decrease Button
        const decreaseBtn = document.createElement('button');
        decreaseBtn.textContent = '-';
        decreaseBtn.className = 'w-7 h-7 rounded-md bg-gray-100 hover:bg-gray-200 font-bold';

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

        subtotal.className = 'text-xs font-bold text-gray-800 whitespace-nowrap';

        subtotal.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

        // Remove Button
        const removeBtn = document.createElement('button');

        removeBtn.textContent = '✕';
        removeBtn.setAttribute('aria-label', `Remove ${item.name}`);
        removeBtn.className = 'text-red-500 hover:text-red-700 font-bold text-sm';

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
            <div class="col-span-full flex flex-col items-center justify-center py-20">
                <p class="text-xl font-semibold text-gray-700">
                    No products found!
                </p>
                <p class="mt-2 text-sm text-gray-400">
                    Try searching for something else.
                </p>
            </div>
        `;
        return;
    }

    list.forEach(function (val) {

        // Product Card
        const card = document.createElement('div');

        card.className = `
            group relative overflow-hidden
            rounded-2xl border border-gray-100
            bg-white p-3 sm:p-4
            shadow-sm
            transition-all duration-300 ease-in-out
            hover:-translate-y-2 hover:shadow-xl
            hover:border-green-200
            cursor-pointer
        `;

        card.addEventListener('click', function () {
            showProductDetails(val);
        });

        // Close modal
closeModal.addEventListener('click', function () {
    productModal.classList.add('hidden');
    productModal.classList.remove('flex');
});

// Add selected product to cart
modalAddToCart.addEventListener('click', function () {
    if (selectedProduct) {
        addToCart(selectedProduct);

        productModal.classList.add('hidden');
        productModal.classList.remove('flex');
    }
});

        // Image Container
        const imageBox = document.createElement('div');

        imageBox.className = `
            relative flex items-center justify-center
            h-44 sm:h-52
            rounded-xl bg-green-50
            overflow-hidden
        `;

        // Category Badge
        const category = document.createElement('span');

        category.className = `
            absolute top-3 left-3 z-10
            rounded-full bg-white
            px-3 py-1
            text-xs font-semibold capitalize
            text-green-700 shadow-sm
        `;

        category.textContent = val.category;

        // Product Image
        const img = document.createElement('img');

        img.src = val.image;
        img.alt = val.name;

        img.className = `
            h-full w-full object-contain p-3
            transition-transform duration-500
            group-hover:scale-110
        `;

        imageBox.append(img, category);

        // Product Information
        const info = document.createElement('div');

        info.className = 'mt-4';

        // Product Name
        const title = document.createElement('h3');

        title.className = `
            text-base sm:text-lg
            font-bold text-gray-800
            transition-colors
            group-hover:text-green-700
        `;

        title.textContent = val.name;

        // Product Description
        const description = document.createElement('p');

        description.className = `
            mt-1 text-sm text-gray-400
            line-clamp-2 min-h-10
        `;

        description.textContent = val.description;

        // Price and Button Container
        const bottom = document.createElement('div');

        bottom.className = `
            mt-4 flex items-center
            justify-between gap-2
            border-t border-gray-100 pt-3
        `;

        // Product Price
        const price = document.createElement('span');

        price.className = `
            text-lg font-extrabold
            text-green-700
        `;

        price.textContent = `$${val.price.toFixed(2)}`;

        // Add to Cart Button
        const addBtn = document.createElement('button');

        addBtn.type = 'button';

        addBtn.className = `
            flex items-center justify-center gap-2
            rounded-xl bg-green-600
            px-3 py-2.5
            text-sm font-semibold text-white
            shadow-sm
            transition-all duration-200
            hover:bg-green-700 hover:shadow-md
            active:scale-95
        `;

        addBtn.innerHTML = `
            <span class="text-lg leading-none">+</span>
            <span>Add</span>
        `;

        // Prevent opening modal when clicking Add
        addBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            addToCart(val);
        });

        bottom.append(price, addBtn);

        info.append(title, description, bottom);

        card.append(imageBox, info);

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

// 13. Products Detail Modal 
function showProductDetails(product) {
    selectedProduct = product;

    modalImage.src = `${product.image}`;
    modalName.textContent =`Item Name: ${product.name}`;
    modalCategory.textContent = `Category: ${product.category}`;
    modalPrice.textContent = `Price: $${product.price.toFixed(2)}`;
    modalDescription.textContent = `Description: ${product.description}`;

    productModal.classList.remove('hidden');
    productModal.classList.add('flex');
}

// 14. INITIAL PAGE RENDERING
productRendering(products);
renderCart();
updateCartSummary();

checkoutBtn.addEventListener('click', function () {

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    window.location.href = 'checkout.html';

});