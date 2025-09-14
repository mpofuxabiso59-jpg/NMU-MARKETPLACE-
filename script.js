// Products
const products = [
{id:1,name:"Nike Air Max",price:2500,img:"assets/images/nike1.jpg"},
{id:2,name:"Adidas Hoodie",price:1200,img:"assets/images/adidas1.jpg"},
{id:3,name:"Laptop 2025",price:7500,img:"assets/images/laptop1.jpg"},
{id:4,name:"Smartphone X",price:5000,img:"assets/images/phone1.jpg"}
];

// Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];
if(document.getElementById("cart-count")) document.getElementById("cart-count").innerText = cart.length;
function addToCart(id){
  const product = products.find(p=>p.id===id);
  cart.push(product);
  localStorage.setItem("cart",JSON.stringify(cart));
  if(document.getElementById("cart-count")) document.getElementById("cart-count").innerText = cart.length;
  alert(`${product.name} added to cart`);
}

// Homepage products
if(document.getElementById("productsGrid")){
  const productsGrid = document.getElementById("productsGrid");
  function displayProducts(productsList){
    productsGrid.innerHTML="";
    productsList.forEach(p=>{
      productsGrid.innerHTML += `<div class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>R${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
    });
  }
  displayProducts(products);

  document.getElementById("searchBar").addEventListener("input", e=>{
    const searchTerm = e.target.value.toLowerCase();
    displayProducts(products.filter(p=>p.name.toLowerCase().includes(searchTerm)));
  });
}

// Cart Page
if(document.getElementById("cartItems")){
  const cartItemsDiv = document.getElementById("cartItems");
  function loadCart(){
    cartItemsDiv.innerHTML="";
    let total=0;
    cart.forEach((p,i)=>{
      total += p.price;
      cartItemsDiv.innerHTML+=`<div>${p.name} R${p.price} <button onclick="removeCartItem(${i})">Remove</button></div>`;
    });
    document.getElementById("cartTotal").innerText = total;
  }
  function removeCartItem(i){
    cart.splice(i,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    loadCart();
    if(document.getElementById("cart-count")) document.getElementById("cart-count").innerText = cart.length;
  }
  loadCart();
  window.proceedToCheckout = ()=>{
    window.location.href="checkout.html";
  }
}

// Checkout
if(document.getElementById("checkoutForm")){
  document.getElementById("checkoutForm").addEventListener("submit", e=>{
    e.preventDefault();
    cart = [];
    localStorage.setItem("cart",JSON.stringify(cart));
    document.getElementById("orderSuccess").style.display="block";
  });
}

// Account
let users = JSON.parse(localStorage.getItem("users")) || [];
if(document.getElementById("signupForm")){
  document.getElementById("signupForm").addEventListener("submit", e=>{
    e.preventDefault();
    const email=document.getElementById("signupEmail").value;
    const pass=document.getElementById("signupPass").value;
    users.push({email,pass});
    localStorage.setItem("users",JSON.stringify(users));
    alert("Signup successful");
  });
}
if(document.getElementById("loginForm")){
  document.getElementById("loginForm").addEventListener("submit", e=>{
    e.preventDefault();
    const email=document.getElementById("loginEmail").value;
    const pass=document.getElementById("loginPass").value;
    const user = users.find(u=>u.email===email && u.pass===pass);
    if(user){
      localStorage.setItem("currentUser",JSON.stringify(user));
      document.getElementById("userInfo").style.display="block";
      document.getElementById("userEmail").innerText=user.email;
      document.getElementById("loginForm").style.display="none";
      document.getElementById("signupForm").style.display="none";
    }else alert("Invalid credentials");
  });
}
function logout(){
  localStorage.removeItem("currentUser");
  location.reload();
}
window.onload = ()=>{
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if(user && document.getElementById("userInfo")){
    document.getElementById("userInfo").style.display="block";
    document.getElementById("userEmail").innerText=user.email;
    document.getElementById("loginForm").style.display="none";
    document.getElementById("signupForm").style.display="none";
  }
};