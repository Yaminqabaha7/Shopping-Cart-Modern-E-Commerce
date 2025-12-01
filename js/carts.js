let cartBox = document.querySelector("#cartItems");
let favBox = document.querySelector("#favItems");

/* =====================================
   قراءة السلة من التخزين
===================================== */
let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
drawCartProducts(cartItems);
updateTotalPrice();

/* =====================================
   رسم عناصر السلة
===================================== */
function drawCartProducts(products) {
  if (!products.length) {
    cartBox.innerHTML = `<h2>Your Cart is Empty</h2>`;
    return;
  }

  cartBox.innerHTML = products
    .map(
      (item) => `
      <div class="cart-card">

        <img class="cart-img" src="${item.imgurl}" alt="">

        <div class="cart-info">
          
          <h3>${item.title}</h3>
          <p class="cart-cat">Category: ${item.category}</p>
          <p class="cart-price">Price: $${item.price}</p>

          <div class="quantity-box">
              <button class="qty-btn" onclick="decreaseQty(${
                item.id
              })">-</button>
              <span id="qty-${item.id}" class="qty-num">${item.qty || 1}</span>
              <button class="qty-btn" onclick="increaseQty(${
                item.id
              })">+</button>
          </div>

          <button class="remove-btn" onclick="removeFromCart(${item.id})">
            Remove
          </button>

        </div>

      </div>
    `
    )
    .join("");
}

/* =====================================
   زيادة الكمية
===================================== */
function increaseQty(id) {
  cartItems = cartItems.map((item) => {
    if (item.id === id) item.qty = (item.qty || 1) + 1;
    return item;
  });

  localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
  drawCartProducts(cartItems);
  updateTotalPrice();
}

/* =====================================
   تقليل الكمية
===================================== */
function decreaseQty(id) {
  cartItems = cartItems.map((item) => {
    if (item.id === id && item.qty > 1) item.qty -= 1;
    return item;
  });

  localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
  drawCartProducts(cartItems);
  updateTotalPrice();
}

/* =====================================
    حذف عنصر من السلة
===================================== */
function removeFromCart(id) {
  cartItems = cartItems.filter((item) => item.id !== id);

  localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
  drawCartProducts(cartItems);
  updateTotalPrice();
}

/* =====================================
   حساب مجموع السعر
===================================== */
function calculateTotalPrice() {
  return cartItems.reduce((total, item) => {
    let qty = item.qty ? item.qty : 1;
    return total + item.price * qty;
  }, 0);
}

/* =====================================
   عرض المجموع على الشاشة
===================================== */
function updateTotalPrice() {
  let totalBox = document.getElementById("totalPrice");
  totalBox.innerHTML = "Total Price: $" + calculateTotalPrice().toFixed(2);
}

/* =====================================
   قراءة المفضلة
===================================== */
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
drawFavorites();

/* =====================================
   رسم المفضلة
===================================== */
function drawFavorites() {
  if (!favorites.length) {
    favBox.innerHTML = `<h2>No Favorites Yet</h2>`;
    return;
  }

  favBox.innerHTML = favorites
    .map(
      (item) => `
      <div class="cart-card">
        <img class="cart-img" src="${item.imgurl}" />
        <div class="cart-info">
          <h3>${item.title}</h3>
          <p class="cart-price">$${item.price}</p>

          <button class="remove-btn" onclick="removeFav(${item.id})">
            Remove Favorite
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

/* =====================================
   حذف عنصر من المفضلة
===================================== */
function removeFav(id) {
  favorites = favorites.filter((item) => item.id !== id);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  drawFavorites();
}
