let paymentTimer = null;
let successTimer = null;

const products = [
  {
    name: "Men T-Shirt",
    price: 499,
    image: "images/tshirt.jpg"
  },
  {
    name: "Women Dress",
    price: 999,
    image: "images/dress.jpg"
  },
  {
    name: "Stylish Watch",
    price: 1299,
    image: "images/watch.jpg"
  },
  {
    name: "Beauty Cream",
    price: 299,
    image: "images/cream.jpg"
  },
  {
    name: "Sarees",
    price: 400,
    image: "images/sarees.jpg"
  },
  { name: "Kurtis",
    price: 350,
    image: "images/kurtis.jpg"
  },
  { name: "Men Pant",
    price: 500,
    image: "images/pant.jpg"
  },
  { name: "Women Tops",
    price: 650,
    image: "images/tops.jpg"
  },
  { name: "Women Jeans",
    price: 550,
    image: "images/jeans.jpg"
  },
  { name: "Men Shoes",
    price: 600,
    image: "images/shoes.jpg"
  },
  { name: "Women Shoes",
    price: 600,
    image: "images/womenshoes.jpg"
  },
  { name: "Laptop",
    price: 35000,
    image: "images/laptop.jpg"
  },
  { name: "Iphone",
    price: 150000,
    image: "images/iphone.jpg"
  },
  { name: "AC",
    price: 45000,
    image: "images/ac.jpg"
  },
  { name: "Washing Machine",
    price: 40000,
    image: "images/washingmachine.jpg"
  },
  { name: "Night Lamp",
    price: 350,
    image: "images/lamp.jpg"
  },
  { name: "Eyeliner",
    price: 200,
    image: "images/eyeliner.jpg"
  },
  { name: "Compact Powder",
    price: 350,
    image: "images/powder.jpg"
  },
  { name: "Anarkali",
    price: 1150,
    image: "images/anarkali.jpg"
  },
  { name: "Maxi",
    price: 350,
    image: "images/maxi.jpg"
  },
  { name: "keyboard",
    price: 500,
    image: "images/keyboard.jpg"
  },
  { name: "Mouse",
    price: 450,
    image: "images/mouse.jpg"
  },
  { name: "Lipstick",
    price: 350,
    image: "images/lipstick.jpg"
  },
  { name: "Kajal",
    price: 250,
    image: "images/kajal.jpg"
  },
  { name: "OTG",
    price: 1500,
    image: "images/otg.jpg"
  },



];

const productList = document.getElementById("product-list")

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-btn")) {

    const card = e.target.parentElement;
    const name = card.querySelector("h3").innerText;
    const price = parseInt(
      card.querySelector("p").innerText.replace("₹", "")
    );

    cart.push({ name, price });
    total += price;

    renderCart();
  }
  
  });

products.forEach(product => {
  const card = document.createElement("div");
  card.className = "card";

  
  card.innerHTML = `
    <span class="wishlist">❤️</span>
    <span class="badge-new">NEW</span>
    <img src="${product.image}">
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <div class="rating">⭐⭐⭐⭐☆</div>
    <button 
      class="add-cart-btn"
      data-name="${product.name}"
      data-price="${product.price}">
      Add to Cart
    </button>
  `;

  productList.appendChild(card);
});

document.addEventListener("click", function(e) {

    if(e.target.classList.contains("add-cart-btn")) {

        const name = e.target.getAttribute("data-name");
        const price = e.target.getAttribute("data-price");

        clearTimeout(paymentTimer);
        clearTimeout(successTimer);

        document.getElementById("qrBox").style.display = "none";
        document.getElementById("successBox").style.display = "none";

        document.getElementById("scanProductName").innerText = name;
        document.getElementById("scanProductPrice").innerText = "Price: ₹" + price;
        document.getElementById("scanProductTotal").innerText = "Total: ₹" + price;

        document.getElementById("qrBox").style.display = "flex";

        paymentTimer = setTimeout(function() {

            document.getElementById("qrBox").style.display = "none";
            document.getElementById("successBox").style.display = "flex";
            playGpaySound();

            successTimer = setTimeout(function() {
                document.getElementById("successBox").style.display = "none";
            }, 2000);

        }, 3000);
    }

    function playGpaySound() {

    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function beep(freq, time) {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.type = "sine";
        oscillator.frequency.value = freq;

        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + time);
    }

    beep(900, 0.15);
    setTimeout(() => beep(1200, 0.15), 180);
}

function closeSuccess(){
   document.getElementById("successBox").style.display = "none";
   document.getElementById("qrBox").style.display = "none";
   clearTimeout(paymentTimer);

}
         
    
});

function closeQR() {
    document.getElementById("qrBox").style.display = "none";
}
function goToCheckout(){
    window.location.href = "checkout.html";
}

function searchCart(){
    let input = document.getElementById("search").value.toLowerCase();
    let items = document.querySelectorAll("#cart-items p");

    items.forEach(item=>{
        if(item.innerText.toLowerCase().includes(input)){
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

function filterCategory(category){
    alert("Category filter demo only");
}

function showPayment(){
    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let phone = document.getElementById("phone").value;

    if(name && address && phone){
        document.getElementById("payment-section").style.display = "block";
        document.getElementById("address-section").style.display = "none";
    } else {
        alert("Fill all details");
    }
}

function showUPI(){
    document.getElementById("upi-section").style.display = "block";
    document.getElementById("cod-section").style.display = "none";
}

function showCOD(){
    document.getElementById("cod-section").style.display = "block";
    document.getElementById("upi-section").style.display = "none";
}

function placeOrder(){
    alert("Order Placed Successfully!");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}

