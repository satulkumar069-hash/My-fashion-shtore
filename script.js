
const WHATSAPP_NUMBER = "916378486904";

const products = [
  {
    id: 1,
    name: "Royal Red Embroidered Suit Set",
    price: 1299,
    category: "Women's Wear",
    image: "red-suit.jpg",
    description: "Beautiful red suit with golden embroidery, palazzo and dupatta."
  }
];

const productGrid = document.getElementById("productGrid");

if (productGrid) {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}"
           style="width:100%;height:280px;object-fit:cover"
           onerror="this.alt='Upload red-suit.jpg to show product photo'">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <h3>₹${product.price}</h3>
        <button onclick="orderProduct(${product.id})">
          Order on WhatsApp
        </button>
      </div>
    </article>
  `).join("");
}

function orderProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const message = `Hello My Fashion Store! I want to order:
${product.name}
Price: ₹${product.price}`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank"
  );
}
