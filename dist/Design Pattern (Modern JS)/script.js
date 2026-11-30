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

const url = 'https://sochain.com/api/v3/balance/BTC/bc1qxhmdufsvnuaaaer4ynz88fspdsxq2h9e9cetdj';
async function test() {
    try {
        console.log('Loading...')
        let response = await fetch(url);
        let data = await response.json();
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }

    finally{
        console.log("Process finished!");
    }

}
test();

const url1 = 'https://sochain.com/api/v3/balance/BTC/bc1qxhmdufsvnuaaaer4ynz88fspdsxq2h9e9cetdj';
const url2 = 'https://sochain.com/api/v3/balance/BTC/bc1qxhmdufsvnuaaaer4ynz88fspdsxq2h9e9cetdj';

async function fetchBalance(url) {
  try {
    console.log('Loading...');
    let response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error.message);
    throw error;
  } finally {
    console.log("Process finished!");
  }
}

async function getAllBalances() {
  try {
    const [url1s, url2s] = await Promise.all([
      fetchBalance(url1),
      fetchBalance(url2)
    ]);

    console.log(url1s, url2s);
  } catch (err) {
    console.error("Failed to fetch all balances:", err.message);
  }
}

getAllBalances();