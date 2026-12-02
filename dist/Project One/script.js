const container = document.querySelector('#container');
const input = document.querySelector('#input');

const allBtn = document.querySelector('#allBtn');
const vegetablesBtn = document.querySelector('#vegetablesBtn');
const fruitsBtn = document.querySelector('#fruitsBtn');

const lowToHigh = document.querySelector('#lowToHighBtn');
const highToLow = document.querySelector('#highToLowBtn');
const sortBtn = document.querySelector('#sortBtn');

const products = [
    { id: 1, name: 'Tomato', price: 14.99, category: 'vegetables', image: '../assets/tomato.jpg' },
    { id: 2, name: 'Coriandor', price: 1.99, category: 'vegetables', image: '../assets/coriender.jpg' },
    { id: 3, name: 'Watermelon', price: 17.99, category: 'fruits', image: '../assets/water meelon.jpg' },
    { id: 4, name: 'Chilli', price: 1.99, category: 'vegetables', image: '../assets/chelee.jpg' },
    { id: 5, name: 'Cabbage', price: 9.99, category: 'vegetables', image: '../assets/cabage.jpg' },
];

// Press / to select the input field
document.addEventListener('keyup', function (evt) {
    const activeTag = document.activeElement.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') {
        return;
    }
    if (evt.key === '/') {
        evt.preventDefault();
        input.focus();
    }
});

// Product Rendering
function productRendering(list) {
    if (list.length === 0) {
        container.innerHTML = "<p class='text-gray-500 p-5 text-center text-xl'>No products found!</p>";
        return;
    }
    container.innerHTML = '';

    list.forEach(function (val) {
        const card = document.createElement('div');
        card.id = 'card';
        card.className = 'rounded-xl flex flex-col p-5 justify-between items-center shadow-2xl hover:scale-105 cursor-pointer duration-200 transition';

        const img = document.createElement('img');
        img.src = val.image;
        img.alt = '';
        img.className = 'w-80 h-80 duration-200 transition hover:scale-105 object-contain';

        const innerDiv = document.createElement('div');
        innerDiv.className = 'flex justify-between items-center gap-8 md:gap-2';

        const title = document.createElement('span');
        title.className = 'text-gray-600 font-bold';
        title.textContent = val.name;

        const price = document.createElement('span');
        price.className = 'font-bold';
        price.textContent = `$${val.price}`;

        const bagImg = document.createElement('img');
        bagImg.src = '../assets/shopping-bag (1).png';
        bagImg.alt = '';
        bagImg.className = 'w-10 h-10 hover:bg-green-400 cursor-pointer rounded-2xl p-1 transition hover:scale-105 duration-100';

        innerDiv.append(title, price, bagImg);
        card.append(img, innerDiv);
        container.appendChild(card);
    });
}
productRendering(products);

// Search Functionality
function search() {
    const searchInp = input.value.toLowerCase();
    const searchedItems = products.filter(function (list) {
        return list.name.toLowerCase().includes(searchInp);
    });
    productRendering(searchedItems);
}
input.addEventListener('input', search);

// Category Button Active State Helper
function setActiveCategoryButton(activeBtn) {
    const filterButtons = [allBtn, vegetablesBtn, fruitsBtn];

    filterButtons.forEach(function (btn) {
        if (btn === activeBtn) {
            btn.classList.remove('text-gray-700');
            btn.classList.add('bg-green-600', 'text-white');
        } else {
            btn.classList.remove('bg-green-600', 'text-white');
            btn.classList.add('text-gray-700');
        }
    });
}

// Filter Buttons: all, vegetables and fruits
function all() {
    setActiveCategoryButton(allBtn);
    productRendering(products);
}
allBtn.addEventListener('click', all);

function vegetables() {
    setActiveCategoryButton(vegetablesBtn);
    const veges = products.filter(function (list) {
        return list.category === 'vegetables';
    });
    productRendering(veges);
}
vegetablesBtn.addEventListener('click', vegetables);

function fruits() {
    setActiveCategoryButton(fruitsBtn);
    const fruit = products.filter(function (list) {
        return list.category === 'fruits';
    });
    productRendering(fruit);
}
fruitsBtn.addEventListener('click', fruits);

// Product Sorting
function toHigh() {
    products.sort((a, b) => a.price - b.price);
    sortBtn.textContent = 'Sorted by Low to High 🔻';
    productRendering(products);
}
lowToHigh.addEventListener('click', toHigh);

function toLow() {
    products.sort((a, b) => b.price - a.price);
    sortBtn.textContent = 'Sorted by High to Low 🔻';
    productRendering(products);
}
highToLow.addEventListener('click', toLow);