const container = document.querySelector('#container');
const searchInput = document.querySelector('#search-input');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortBtn = document.querySelector('#sort-btn');
const fvt = document.querySelector('#fav-filter-btn');

const url = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=12&page=1';

let allCoinsData = []; // Store data globally for instant search & filtering
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Helper to format big numbers (e.g., $1.19T or $202.10B)
function formatMarketCap(num) {
    if (!num) return 'N/A';
    if (num >= 1e12) return '$' + (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return '$' + (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return '$' + (num / 1e6).toFixed(2) + 'M';
    return '$' + num.toLocaleString();
}

// Render cards cleanly
function renderCoins(coinsList) {
    if (coinsList.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-16 bg-slate-900/60 rounded-2xl border border-slate-800">
                <p class="text-lg font-bold text-slate-300">No cryptocurrencies found</p>
                <p class="text-sm text-slate-500 mt-1">Try searching another coin name or symbol.</p>
            </div>
        `;
        return;
    }

    let cardsHTML = '';

    coinsList.forEach(info => {
        const change24h = info.price_change_percentage_24h ?? 0;
        const isPositive = change24h >= 0;

        // Dynamic Green/Red Styling based on 24h profit/loss
        const badgeStyle = isPositive
            ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
            : 'bg-rose-500/15 text-rose-400 border-rose-500/30';
        const arrow = isPositive ? '▲' : '▼';

       
        cardsHTML += `
            <div class="group bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 flex flex-col justify-between">
                
            <!-- Top Row: Icon, Name, Symbol & Rank -->
            <div class="flex items-center justify-between mb-5">
            <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-full bg-slate-800 p-2 flex items-center justify-center border border-slate-700 group-hover:scale-105 transition-transform">
            <img src="${info.image}" alt="${info.name}" class="w-full h-full object-contain">
            </div>
            <div>
            <h2 class="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">${info.name}</h2>
            <span class="text-xs font-semibold uppercase text-slate-400 tracking-wider">${info.symbol}</span>
            </div>
            </div>
            <span class = 'cursor-pointer bg-red-500 p-1 rounded-4xl fav-btn' data-id='${info.id}'> ★ </span>

                    <span class="text-xs font-bold text-slate-400 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
                        Rank #${info.market_cap_rank}
                    </span>
                    </div>
                    
                    <!-- Middle Row: Current Price & 24h Percentage Badge -->
                <div class="flex items-baseline justify-between mb-5">
                    <div>
                        <p class="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">Current Price</p>
                        <p class="text-2xl font-extrabold text-white tracking-tight">
                            $${info.current_price.toLocaleString()}
                            </p>
                            </div>
                            
                            <span class="text-xs font-bold px-2.5 py-1 rounded-lg border ${badgeStyle}">
                            ${arrow} ${Math.abs(change24h).toFixed(2)}%
                    </span>
                </div>

                <!-- Bottom Stats Grid: 24h High/Low & Market Cap -->
                <div class="grid grid-cols-3 gap-2 pt-4 border-t border-slate-800/80 text-xs">
                <div class="bg-slate-950/60 p-2 rounded-lg">
                <p class="text-[10px] text-slate-500">24h High</p>
                <p class="font-semibold text-slate-200 mt-0.5">$${info.high_24h?.toLocaleString() ?? 'N/A'}</p>
                </div>
                    <div class="bg-slate-950/60 p-2 rounded-lg">
                        <p class="text-[10px] text-slate-500">24h Low</p>
                        <p class="font-semibold text-slate-200 mt-0.5">$${info.low_24h?.toLocaleString() ?? 'N/A'}</p>
                    </div>
                    <div class="bg-slate-950/60 p-2 rounded-lg">
                        <p class="text-[10px] text-slate-500">Market Cap</p>
                        <p class="font-semibold text-emerald-400 mt-0.5">${formatMarketCap(info.market_cap)}</p>
                    </div>
                    </div>
            </div>
            
        `;

    });

    container.innerHTML = cardsHTML;
}

// Fetch Data
async function cryptoDates() {
    try {
        container.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center py-20 text-slate-400">
                <div class="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                <p class="text-sm font-medium">Loading live market data...</p>
            </div>
        `;

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch. Status: ${response.status}`);
        }

        allCoinsData = await response.json();
        console.log(allCoinsData)
        renderCoins(allCoinsData);

    } catch (err) {
        console.error(err.message);
        container.innerHTML = `
            <div class="col-span-full text-center py-12 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400">
                <p class="font-bold">Market Data Unavailable</p>
                <p class="text-xs mt-1">${err.message}</p>
            </div>
        `;
    }
}

// Instant Search Event
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    const filtered = allCoinsData.filter(coin =>
        coin.name.toLowerCase().includes(term) ||
        coin.symbol.toLowerCase().includes(term)
    );
    renderCoins(filtered);
});

// Gainers / Losers Filter Buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
            b.classList.remove('bg-emerald-500', 'text-slate-950');
            b.classList.add('text-slate-300');
        });
        btn.classList.remove('text-slate-300');
        btn.classList.add('bg-emerald-500', 'text-slate-950');

        const type = btn.getAttribute('data-filter');
        if (type === 'all') renderCoins(allCoinsData);
        if (type === 'gainers') renderCoins(allCoinsData.filter(c => c.price_change_percentage_24h > 0));
        if (type === 'losers') renderCoins(allCoinsData.filter(c => c.price_change_percentage_24h < 0));
    });
});

// Toggle Price High to Low
let isHighToLow = true;

sortBtn.addEventListener('click', function () {
    if (isHighToLow) {
        allCoinsData.sort((a, b) => b.current_price - a.current_price);
        sortBtn.textContent = 'Sort by Low to High';
        isHighToLow = false
    } else {
        allCoinsData.sort((a, b) => a.current_price - b.current_price);
        sortBtn.textContent = 'Sort by High to Low';
        isHighToLow = true;
    }
    renderCoins(allCoinsData);

});

 container.addEventListener('click', function (e) {
            if (e.target.classList.contains('fav-btn')) {
                const coinId = e.target.getAttribute('data-id');
                console.log('favorite clicked for: ', coinId);
                if (favorites.includes(coinId)) {
                    favorites = favorites.filter(id => id !== coinId);
                } else {
                    favorites.push(coinId);
                }
                localStorage.setItem('favorites', JSON.stringify(favorites));
                console.log('Saved Favorites:', favorites);
            }
        })

fvt.addEventListener('click', function () {
    const favCoins = allCoinsData.filter(coin => favorites.includes(coin.id));
    renderCoins(favCoins);
});
cryptoDates();