# 🛒 E-Commerce Web Application

A full-stack e-commerce web application built using **HTML, CSS, JavaScript, PHP, and MySQL**.  
This project allows users to browse products, add them to a cart, and place orders through a checkout system with real-time stock management.

---

## 🚀 Features

- User authentication (login / register)
- Product listing with dynamic data from database
- Shopping cart (Add / Remove / Update quantity)
- Checkout system
- Order management
- Stock quantity auto-update after purchase
- Secure backend logic (no stock update from frontend)
- Clean and responsive UI

---

## 🧑‍💻 Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)
- LocalStorage for cart management

### Backend
- PHP (PDO)
- REST-style API
- JSON communication

### Database
- MySQL
- Relational database design
- Transactions for order processing

---

## 🗄️ Database Structure

- `users`
- `products`
- `orders`
- `order_items`

The `order_items` table is used to manage the relationship between orders and products, allowing multiple products per order.

---

## ⚙️ Installation & Setup

1. Clone the repository
2. Import the database (`.sql` file) into MySQL
3. Configure database connection in `db.php`
4. Run the project using a local server (XAMPP / WAMP)
5. Open the project in your browser

---

## 🔐 Security Notes

- Stock validation is handled on the backend
- Database operations use prepared statements (PDO)
- Orders are processed using database transactions

---

## 📈 Future Improvements

- Payment gateway integration
- Admin dashboard
- Order status tracking
- Email notifications
- Framework version (Laravel / React)

---

## 📌 Author

Developed by **Haytam Nefal**  
Full-Stack Web Developer

---

![Alt text](/Front-End/design/image-design.png)