# 🛍️ Vibe Commerce - Full Stack E-Commerce Cart

A modern, aesthetically pleasing shopping cart application built with React, Node.js, Express, and MongoDB.

## ✨ Features

- 🎨 Beautiful pastel-themed UI with smooth animations
- 🛒 Full shopping cart functionality (add/remove/update quantities)
- 💳 Mock checkout with order confirmation
- 🌐 Fake Store API integration for product data
- 💾 MongoDB persistence for cart and orders
- 📱 Fully responsive design
- ⚡ Real-time cart updates
- 🎯 Error handling and loading states

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Tailwind CSS
- Lucide React (icons)
- Fetch API

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- Axios (for Fake Store API)
- CORS

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Setup Steps

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd vibe-commerce
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Configure Environment**
   Create `.env` file in backend folder:
```
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
PORT=5000
```

4. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

5. **Start MongoDB**
```bash
# Mac
brew services start mongodb-community

# Windows - start MongoDB service from Services panel

# Linux
sudo systemctl start mongodb
```

6. **Run the Application**

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

7. **Access the App**
   Open browser at: `http://localhost:3000`

## 🎯 API Endpoints

### Products
- `GET /api/products` - Fetch all products (integrated with Fake Store API)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
```json
  { "productId": 1, "quantity": 1 }
```
- `PUT /api/cart/:id` - Update item quantity
```json
  { "quantity": 2 }
```
- `DELETE /api/cart/:id` - Remove item from cart

### Checkout
- `POST /api/checkout` - Process order
```json
  {
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "cartItems": [...]
  }
```

## 📁 Project Structure
```
vibe-commerce/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── checkout.js
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

## 🎨 Screenshots

[Add screenshots here of:]
- Products page
- Cart sidebar
- Checkout modal
- Order confirmation

## 🚀 Features Implemented

✅ **Core Requirements:**
- Full REST API with all required endpoints
- MongoDB database integration
- React frontend with responsive design
- Shopping cart functionality
- Mock checkout process

✅ **Bonus Features:**
- Database persistence (MongoDB)
- Comprehensive error handling
- Fake Store API integration
- Loading states and notifications
- Modern, animated UI
- Order history stored in database

## 💡 Future Enhancements

- User authentication
- Product search and filtering
- Order history page
- Payment gateway integration
- Admin dashboard
- Product reviews and ratings

## 👨‍💻 Developer

Built with ❤️ for Vibe Commerce Internship

## 📄 License
