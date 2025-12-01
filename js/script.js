/*******************************
 *   NAVBAR USER INFO
 *******************************/
let userInfo = document.querySelector("#user_info");
let userD = document.querySelector("#user");
let links = document.querySelector("#links");

if (localStorage.getItem("username")) {
  links.remove();
  userInfo.style.display = "flex";
  userD.innerHTML = localStorage.getItem("username");
}

let logOutBtn = document.querySelector("#logout");
if (logOutBtn) {
  logOutBtn.addEventListener("click", function () {
    localStorage.clear();
    window.location = "login.html";
  });
}

/*******************************
 *   PRODUCTS DATA
 *******************************/
let products = [
  {
    id: 1,
    title: "Laptop",
    price: 400,
    category: "Electronics",
    imgurl: "image/i1.avif",
  },
  {
    id: 2,
    title: "Smartphone",
    price: 350,
    category: "Electronics",
    imgurl: "image/i2.avif",
  },
  {
    id: 3,
    title: "Headphones",
    price: 120,
    category: "Audio",
    imgurl: "image/i3.avif",
  },
  {
    id: 4,
    title: "Smartwatch",
    price: 200,
    category: "Wearables",
    imgurl: "image/i4.avif",
  },
  {
    id: 5,
    title: "Tablet",
    price: 280,
    category: "Electronics",
    imgurl: "image/i5.avif",
  },
  {
    id: 6,
    title: "Gaming Console",
    price: 500,
    category: "Gaming",
    imgurl: "image/i6.avif",
  },
  {
    id: 7,
    title: "Camera",
    price: 450,
    category: "Photography",
    imgurl: "image/i7.avif",
  },
  {
    id: 8,
    title: "Keyboard",
    price: 60,
    category: "Accessories",
    imgurl: "image/i8.avif",
  },
  {
    id: 9,
    title: "Mouse",
    price: 25,
    category: "Accessories",
    imgurl: "image/i9.avif",
  },
];

let container = document.querySelector(".products-container");

/*******************************
 *   DISPLAY ITEMS
 *******************************/
function drawItems(list = products) {
  container.innerHTML = list
    .map(
      (product) => `
      <div class="col">
        <div class="card h-100 product-card">
          <img src="${product.imgurl}" alt="${product.title}" />
          <div class="card-body">
            <h5 class="card-title">${product.title}</h5>
            <p class="product-price">Price: $${product.price}</p>
            <p class="product-category">Category: ${product.category}</p>
            <div class="product-actions">
              <i class="fas fa-heart fav-icon"
   data-id="${product.id}"
   onclick="toggleFavorite(${product.id})">
</i>

              <button class="btn btn-primary w-100" onclick="addToCart(${product.id})">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>`
    )
    .join("");
}
drawItems();

/*******************************
 *   CART DROPDOWN
 *******************************/
let cartProductDiv = document.querySelector(".carts_products div");
let badge = document.querySelector(".badge");

let addedItem = JSON.parse(localStorage.getItem("ProductsInCart")) || [];

/*******************************
 *   UPDATE MINI CART (Dropdown)
 *******************************/
function updateMiniCart() {
  cartProductDiv.innerHTML = "";

  addedItem.forEach((item) => {
    cartProductDiv.innerHTML += `
      <div class="cart-item-box">
        <h4>${item.title}</h4>
        <div class="price">Price: $${item.price}</div>

        <div class="quantity-box">
          <button onclick="changeQty(${item.id}, 'dec')">-</button>
          <span>${item.qty || 1}</span>
          <button onclick="changeQty(${item.id}, 'inc')">+</button>
        </div>
      </div>
    `;
  });

  badge.style.display = "block";
  badge.innerHTML = addedItem.length;
}

updateMiniCart();

/*******************************
 *   ADD TO CART
 *******************************/
function addToCart(id) {
  if (!localStorage.getItem("username")) {
    window.location = "login.html";
    return;
  }

  let selected = addedItem.find((item) => item.id === id);

  if (selected) {
    selected.qty += 1;
  } else {
    let product = products.find((p) => p.id === id);
    addedItem.push({ ...product, qty: 1 });
  }

  localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
  updateMiniCart();
}

/*******************************
 *   CHANGE QUANTITY (+ / -)
 *******************************/
function changeQty(id, type) {
  addedItem = addedItem.map((item) => {
    if (item.id === id) {
      if (type === "inc") item.qty += 1;
      if (type === "dec" && item.qty > 1) item.qty -= 1;
    }
    return item;
  });

  localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
  updateMiniCart();
}

/*******************************
 *   OPEN CART DROPDOWN
 *******************************/
let shoppingCartIcon = document.querySelector(".shopping_cart");
let cartsProducts = document.querySelector(".carts_products");

shoppingCartIcon.addEventListener("click", () => {
  if (cartProductDiv.innerHTML.trim() !== "") {
    cartsProducts.style.display =
      cartsProducts.style.display === "block" ? "none" : "block";
  }
});

/*******************************
 *   SEARCH SYSTEM
 *******************************/
let searchInput = document.getElementById("searchInput");
let searchFilter = document.getElementById("searchFilter");
let searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function () {
  let value = searchInput.value.toLowerCase();
  let filter = searchFilter.value;

  let filtered = products.filter((item) =>
    item[filter].toLowerCase().includes(value)
  );

  if (value.trim() === "") {
    drawItems();
  } else {
    drawItems(filtered);
  }
});
/*******************************
 *   favourit SYSTEM
 *******************************/
let favorites = localStorage.getItem("favorites")
  ? JSON.parse(localStorage.getItem("favorites"))
  : [];
function toggleFavorite(id) {
  let item = products.find((p) => p.id === id);
  if (!item) return;

  // هل المنتج موجود في المفضلة؟
  let exists = favorites.some((f) => f.id === id);

  if (exists) {
    // احذفه
    favorites = favorites.filter((f) => f.id !== id);
  } else {
    // أضفه
    favorites.push(item);
  }

  // خزّنه
  localStorage.setItem("favorites", JSON.stringify(favorites));

  // تحديث شكل الأيقونة
  updateFavoriteIcons();
}
function updateFavoriteIcons() {
  document.querySelectorAll(".fav-icon").forEach((icon) => {
    let productId = icon.getAttribute("data-id");
    let found = favorites.some((f) => f.id == productId);

    if (found) {
      icon.classList.add("active-fav");
    } else {
      icon.classList.remove("active-fav");
    }
  });
}
