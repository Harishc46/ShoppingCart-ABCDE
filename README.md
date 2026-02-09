# Shopping Cart E-Commerce Application

A full-stack e-commerce application with user authentication, shopping cart, and order management.

## Features

- **User Authentication**: Sign up and login with single-device session management
- **Item Management**: Browse and add items to cart
- **Shopping Cart**: Add items to cart and view cart contents
- **Order Management**: Convert cart to order and view order history
- **Single Device Login**: Users can only be logged in from one device at a time

## Tech Stack

### Backend
- Node.js & Express
- MongoDB & Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React with Vite
- Tailwind CSS for styling
- Axios for API calls
- Lucide React for icons

## Project Structure

```
ShoppingCart-ABCDE/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Item.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── itemRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   └── ItemList.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/shoppingcart
JWT_SECRET=your-secret-key-change-in-production
```

4. (Optional) Seed initial items for testing:
```bash
npm run seed
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Users
- `POST /users` - Create a new user
- `GET /users` - List all users
- `POST /users/login` - Login user (returns JWT token)
- `POST /users/logout` - Logout user (requires authentication)

### Items
- `POST /items` - Create an item
- `GET /items` - List all items

### Carts (Protected - requires authentication)
- `POST /carts` - Add item to cart
- `GET /carts` - Get user's cart

### Orders (Protected - requires authentication)
- `POST /orders` - Convert cart to order
- `GET /orders` - List user's orders

## Usage

1. **Sign Up**: Create a new account on the login screen
2. **Login**: Use your credentials to login (single device restriction applies)
3. **Browse Items**: View all available items on the main screen
4. **Add to Cart**: Click on any item to add it to your cart
5. **View Cart**: Click the "Cart" button to see all items in your cart
6. **View Orders**: Click "Order History" to see all your past orders
7. **Checkout**: Click "Checkout" to convert your cart into an order
8. **Logout**: Click "Logout" to end your session

## Single Device Session Management

The application enforces single-device login:
- When a user logs in, a JWT token is stored in the database
- If a user tries to login from another device while already logged in, they will receive an error message
- Logging out clears the token, allowing the user to login again

## Notes

- The application doesn't manage inventory (stock levels) as per requirements
- Each user can have only one active cart
- Cart is automatically cleared after order placement
- All cart and order operations require authentication
