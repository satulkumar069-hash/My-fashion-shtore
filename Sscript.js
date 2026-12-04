
const WHATSAPP_NUMBER = "916378486904";

const products = [
  {id:1,name:"Red Embroidered Suit",price:1299},
  {id:2,name:"Pink Party Wear Suit",price:999},
  {id:3,name:"Black Kurti Set",price:799},
  {id:4,name:"Blue Anarkali Suit",price:1499},
  {id:5,name:"Floral Kurti",price:599},
  {id:6,name:"Yellow Cotton Suit",price:699},
  {id:7,name:"Green Palazzo Set",price:899},
  {id:8,name:"White Designer Suit",price:1199},
  {id:9,name:"Printed Kurti",price:549},
  {id:10,name:"Maroon Festive Suit",price:1399}
];

const grid = document.getElementById("productGrid");

if(grid){
  grid.innerHTML = products.map(p => `
    <div style="padding:15px;border:1px solid #ddd;margin:10px;border-radius:10px">
      <h3>${p.name}</h3>
      <h2>₹${p.price}</h2>
      <button onclick="orderNow('${p.name}',${p.price})">
        Order on WhatsApp
      </button>
    </div>
  `).join("");
}

function orderNow(name,price){
  const msg = `Hello! I want ${name}, Price ₹${price}`;
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
    "_blank"
  );
}
