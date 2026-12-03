const product = (function () {
    const totalProducts = 9;

    function productPrice() {
        const price = 50;
        console.log(price * totalProducts);
    }

    function productCategory() {
        const category = 'Tech';
        console.log(category);
    }

    return {
        pricing: productPrice,
        category: productCategory,
    }
})();

//Revealing Module Pattern
product.pricing();
product.category();
