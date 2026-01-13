const products = [
  {
    id: 1,
    name: "Nike Air Force 1",
    price: 7995,
    image: "images/shoe1.png"
  },
  {
    id: 2,
    name: "Nike Air Jordan",
    price: 12995,
    image: "images/shoe2.png"
  },
  {
    id: 3,
    name: "Nike ZoomX",
    price: 9995,
    image: "images/shoe3.png"
  }
];

const productList = document.getElementById("product-list");

if (productList) {
  products.forEach(product => {
    productList.innerHTML += `
      <div class="product-card">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>₹ ${product.price}</p>
      </div>
    `;
  });
}
