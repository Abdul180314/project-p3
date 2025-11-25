let cartCount = 0; // Totaal aantal artikelen in de winkelwagentje
let cartItems = []; // Array om artikelen in de winkelwagentje op te slaan

// Toggle de zichtbaarheid van de winkelwagentje
function toggleCart() {
    document.body.classList.toggle('showCart');
}

// Voeg een artikel toe aan de winkelwagentje
function addItemToCart(productName, productPrice, productImage) {
    const existingItem = cartItems.find(item => item.name === productName);
    if (existingItem) {
        existingItem.quantity++; // Verhoog de hoeveelheid als het artikel al bestaat
    } else {
        // Voeg nieuw artikel toe aan de winkelwagentje
        cartItems.push({ name: productName, price: productPrice, image: productImage, quantity: 1 });
    }

    cartCount++; // Verhoog het totale aantal artikelen
    document.getElementById('cart-count').innerText = cartCount; // Update de weergave van het aantal artikelen in de winkelwagentje
    updateCartDisplay(); // Update de weergave van de winkelwagentje
}

// Update de weergave van de winkelwagentje
function updateCartDisplay() {
    const cartList = document.querySelector('.listCart');
    cartList.innerHTML = ''; // Maak bestaande artikelen leeg

    cartItems.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <span>${item.name} - ${item.quantity}</span>
            <button onclick="removeItem('${item.name}')">Verwijderen</button>
        `;
        cartList.appendChild(cartItem); // Voeg het nieuwe artikel toe aan de winkelwagentje
    });
}

// Wijzig de hoeveelheid van een artikel in de winkelwagentje
function changeQuantity(productName, change) {
    const item = cartItems.find(item => item.name === productName);
    if (item) {
        item.quantity += change; // Update de hoeveelheid
        if (item.quantity < 1) {
            removeItem(productName); // Verwijder artikel als de hoeveelheid minder dan 1 is
        } else {
            updateCartDisplay(); // Update de weergave als de hoeveelheid geldig is
        }
    }
}

// Verwijder een artikel uit de winkelwagentje
function removeItem(productName) {
    cartItems = cartItems.filter(item => item.name !== productName); // Filter het artikel eruit
    cartCount = cartItems.reduce((total, item) => total + item.quantity, 0); // Update het totale aantal
    document.getElementById('cart-count').innerText = cartCount; // Update de weergave van het aantal artikelen in de winkelwagentje
    updateCartDisplay(); // Update de weergave van de winkelwagentje
}