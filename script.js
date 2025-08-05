
const products = [
  {
    name: "Kawasaki Ninja ZX-10R",
    price: "$15,999",
    image: "https://picsum.photos/id/1080/400/300",
    description: "998cc inline-four superbike with advanced traction control."
  },
  {
    name: "Yamaha MT-09",
    price: "$9,399",
    image: "https://picsum.photos/id/1018/400/300",
    description: "Triple-cylinder torque monster with lightweight agility."
  },
  {
    name: "Honda CBR1000RR-R",
    price: "$28,500",
    image: "https://picsum.photos/id/1025/400/300",
    description: "Track-focused precision with MotoGP-inspired tech."
  }
];

const productGrid = document.getElementById("productGrid");

products.forEach(product => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <h2>${product.name}</h2>
    <p><strong>${product.price}</strong></p>
    <p>${product.description}</p>
  `;
  productGrid.appendChild(div);
});
