const parent = document.getElementById('main');
console.log(parent);

const cards = [
    {
        title : "Audionic Trance Move Portable Bluetooth Speaker",
        price : "Rs. 29,850",
        sale: "Rs. 75,999-62%",
        image : "./pic/image.jpg"
    },
    {
        title: "Audionic Trance Move Portable Bluetooth Speaker",
        price: "Rs. 29,850",
        sale: "Rs. 75,999-62%",
        image: "./pic/image.jpg"
    },
    {
        title: "Audionic Trance Move Portable Bluetooth Speaker",
        price: "Rs. 29,850",
        sale: "Rs. 75,999-62%",
        image: "./pic/image.jpg"
    },
    {
        title: "Audionic Trance Move Portable Bluetooth Speaker",
        price: "Rs. 29,850",
        sale: "Rs. 75,999-62%",
        image: "./pic/image.jpg"
    },
    {
        title: "Audionic Trance Move Portable Bluetooth Speaker",
        price: "Rs. 29,850",
        sale: "Rs. 75,999-62%",
        image: "./pic/image.jpg"
    }
]


for (let i = 0; i < cards.length; i++){
    let card = `<div class="card">
    <img src="${cards[i].image}" alt="Beach view" class="card-image">
    <div class="card-content">
      <h1 class="card-tag">${cards[i].title}</h1>
      <p class="card-title">${cards[i].price}</p>
      <p class="card-title">${cards[i].sale}</p>
    </div>
  </div>`;
    parent.innerHTML += card;
}