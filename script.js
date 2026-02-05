let money = 100;

const products = [
    { id: 1, name: "🍎", price: 5, stock: 10, owned: 0 },
    { id: 2, name: "🍞", price: 8, stock: 5, owned: 0 },
    { id: 3, name: "🧀", price: 15, stock: 30, owned: 0 }
];

const cards = [];
const store = document.querySelector("#store");
const moneySpan = document.querySelector("#money");

function updateMoney() {
    moneySpan.textContent = money;
}

function createProductCard(product) {
    const card = document.createElement("div");
    card.classList.add("product");

    card.innerHTML = `
        <h2>${product.name}</h2>
        <p>Prix : ${product.price} €</p>
        <p>Stock magasin : <span class="stock">${product.stock}</span></p>
        <p>Vous avez : <span class="owned">${product.owned}</span></p>
        <button class="buy">Acheter</button>
        <button class="sell">Vendre</button>
    `;

    const buyBtn = card.querySelector(".buy");
    const sellBtn = card.querySelector(".sell");
    const stockSpan = card.querySelector(".stock");
    const ownedSpan = card.querySelector(".owned");

    function updateButtons() {
        buyBtn.disabled = money < product.price || product.stock === 0;
        sellBtn.disabled = product.owned === 0;
    }

    buyBtn.addEventListener("click", () => {
        if (money >= product.price && product.stock > 0) {
            money -= product.price;
            product.stock--;
            product.owned++;

            updateMoney();
            stockSpan.textContent = product.stock;
            ownedSpan.textContent = product.owned;

            updateAllButtons();
        }
    });

    sellBtn.addEventListener("click", () => {
        if (product.owned > 0) {
            money += product.price;
            product.stock++;
            product.owned--;

            updateMoney();
            stockSpan.textContent = product.stock;
            ownedSpan.textContent = product.owned;

            updateAllButtons();
        }
    });

    return { card, updateButtons };
}

function updateAllButtons() {
    cards.forEach(c => c.updateButtons());
}


function initStore() {
    store.innerHTML = "";
    cards.length = 0;

    products.forEach(product => {
        const c = createProductCard(product);
        cards.push(c);
        store.appendChild(c.card);
    });

    updateAllButtons();
}


initStore();
updateMoney();
