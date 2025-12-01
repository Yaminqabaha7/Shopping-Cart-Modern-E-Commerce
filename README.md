🛒 Shopping Cart — Modern E-Commerce Web App

A clean, responsive, and fully interactive front-end e-commerce website built using HTML, CSS, JavaScript, and LocalStorage.
The website supports user accounts, shopping cart, favorites, product search, and a dynamic mini-cart dropdown.

✨ Features
🔐 Authentication System

User registration with LocalStorage

Login / Logout

Auto-hide login & register links

Display username dynamically in navbar

🛍 Shopping Cart

Add products to cart

Increase / decrease quantity

Remove items

Cart saved in LocalStorage

Mini-cart dropdown inside navbar

Full cart page (card_products.html)

Auto calculate total price

❤️ Favorites (Wishlist)

Add/remove favorite items

Red active heart icon

Stored in LocalStorage

Favorites page can be added easily

🔎 Product Search

Search by product title or category

Fully dynamic filtering

Instant UI update

🧩 UI & UX Features

Responsive dark header (#0D1117)

Modern color palette (#00ADB5 + white)

Smooth hover animations

Clean styled product cards

Beautiful login / register forms

Dropdown mini-cart with shadow

🗂 Project Structure
project/
├─ index.html
├─ card_products.html
├─ login.html
├─ register.html
│
├─ js/
│  ├─ script.js          # Home page logic (cart, favorites, search)
│  ├─ carts.js           # Cart page logic
│  └─ register.js        # Signup / login system
│
├─ css/
│  ├─ style.css
│  └─ all.css            # FontAwesome
│
└─ image/
   ├─ i1.avif … i9.avif  # product images
   └─ logos / icons

🚀 Getting Started
Run Locally (recommended)

No backend needed.

python -m http.server 5500


Then open:

http://localhost:5500


or just double-click index.html.

📡 Deploy on GitHub Pages

Upload project to a GitHub repo

Go to Settings → Pages

Select branch: main

Select folder: / (root)

Save → Your site goes live! 🚀

🧰 Tech Stack
Technology	Usage
HTML5	Structure
CSS3	Styling, layout
Bootstrap Grid	Responsive layout
JavaScript (ES6)	Logic & dynamic UI
LocalStorage	Save cart, favorites, user data
Font Awesome	Icons
🎨 Customization
Change Colors (in style.css)
--primary: #00ADB5;
--dark: #0D1117;
--light: #FFFFFF;
--gray: #F8F9FA;

Edit Product List (in script.js)
let products = [
  { id: 1, title: "Laptop", price: 400, category: "Electronics", imgurl: "image/i1.avif" },
  { id: 2, title: "Smartphone", price: 350, category: "Electronics", imgurl: "image/i2.avif" },
  ...
];

🧪 Checklist Before Publish

 Test login / logout

 Test adding & removing cart items

 Confirm favorites work

 Test mobile responsiveness

 Ensure all images load correctly

 Confirm search works for both title & category

🤝 Credits

Font Awesome – Icons

Bootstrap Grid – Layout helper

Your custom UI – Shopping Cart Theme

📄 License

Free to use for personal or educational projects.

⚡ Extra Features You Can Add

Admin dashboard

Checkout page + total bill

Order history

Favorite products page

Profile page