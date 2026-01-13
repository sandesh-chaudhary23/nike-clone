const cartItems = document.getElementById("cartItems");
const totalText = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

cart.forEach(item => {
  total += item.price;
  cartItems.innerHTML += `
    <p>${item.name} - ₹${item.price}</p>
  `;
});

totalText.innerText = "Total: ₹" + total;
