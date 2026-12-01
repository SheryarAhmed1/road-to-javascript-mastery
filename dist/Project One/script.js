const container = document.querySelector('#container');
const products = [
    { id: 1, name: 'Tomato', price: 14.99, category: 'vagetables', image: '../assets/tomato.jpg', },
    { id: 2, name: 'Coriandor', price: 1.99, category: 'vagetables', image: '../assets/coriender.jpg', },
    { id: 3, name: 'Watermelon', price: 7.99, category: 'fruits', image: '../assets/water meelon.jpg', },
    { id: 4, name: 'Chilli', price: 1.99, category: 'vagetables', image: '../assets/chelee.jpg', },
    { id: 5, name: 'Cabbage', price: 9.99, category: 'vagetables', image: '../assets/cabage.jpg', },
];

products.forEach(function (val) {
    const card = document.createElement('div');
    card.id = 'card';
    card.className = 'rounded-xl flex flex-col p-5 justify-between items-center shadow-2xl hover:scale-105 cursor-pointer duration-200 transition';

    const img = document.createElement('img');
    img.src = val.image;
    img.alt = '';
    img.className = 'w-80 h-80 duration-200 transition hover:scale-105 object-contain';

    const innerDiv = document.createElement('div');
    innerDiv.className = 'flex justify-between items-center gap-8';

    const title = document.createElement('span');
    title.className = 'text-gray-600 font-bold';
    title.textContent = val.name;

    const price = document.createElement('span');
    price.className = 'font-bold';
    price.textContent = val.price;
    ''
    const bagImg = document.createElement('img');
    bagImg.src = '../assets/shopping-bag (1).png';
    bagImg.alt = '';
    bagImg.className = 'w-10 h-10 hover:bg-green-400 cursor-pointer rounded-2xl p-1 transition hover:scale-105 duration-100';

    innerDiv.append(title, price, bagImg);
    card.append(img, innerDiv);
    container.appendChild(card);
});