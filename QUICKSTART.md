# Quick Start Guide

Follow these steps to run the Shopping Cart application:

## Prerequisites

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** - Either:
   - Install MongoDB locally: [Download here](https://www.mongodb.com/try/download/community)
   - OR use MongoDB Atlas (cloud): [Sign up here](https://www.mongodb.com/cloud/atlas)

## Step 1: Setup Backend

1. Open a terminal/command prompt and navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `backend` folder:
   - Copy the `.env.example` file or create a new `.env` file
   - Add the following content:
     ```
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/shoppingcart
     JWT_SECRET=your-secret-key-change-in-production
     ```
   - **Note**: If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string

4. (Optional) Seed sample items:
   ```bash
   npm run seed
   ```

5. Start the backend server:
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   You should see: `Server is running on port 5000` and `Connected to MongoDB`

## Step 2: Setup Frontend

1. Open a **NEW** terminal/command prompt and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

   You should see: `Local: http://localhost:3000`

## Step 3: Access the Application

1. Open your web browser
2. Navigate to: `http://localhost:3000`
3. You should see the Login screen

## Step 4: Test the Application

1. **Sign Up**: Click "Don't have an account? Sign Up" and create a new user
2. **Login**: Use your credentials to login
3. **Browse Items**: View all available items
4. **Add to Cart**: Click on any item to add it to your cart
5. **View Cart**: Click the "Cart" button to see your cart items
6. **Checkout**: Click "Checkout" to place an order
7. **View Orders**: Click "Order History" to see your past orders

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running locally, OR
- Update the `MONGODB_URI` in `.env` to your MongoDB Atlas connection string

### Port Already in Use
- Backend: Change `PORT=5000` to another port (e.g., `PORT=5001`) in `.env`
- Frontend: Vite will automatically use the next available port

### CORS Errors
- Make sure the backend is running on port 5000
- Check that the frontend proxy is configured correctly in `vite.config.js`

### No Items Showing
- Run the seed script: `cd backend && npm run seed`
- Or create items manually via POST `/items` API

## Running in Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```
