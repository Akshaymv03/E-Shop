# E-Shop
A complete e-commerce web application built with React (Vite) and Django REST Framework

# User Features

User Authentication: Secure JWT-based registration and login system
Product Browsing: View all products with images, prices, and descriptions
Search & Filter: Search products by name and filter by categories
Product Details: Detailed product pages with stock information
Shopping Cart: Add, update, remove items, and view cart total
Order Processing: Complete checkout with shipping address
Order History: View past orders with status tracking
Responsive Design: Mobile-friendly UI with Tailwind CSS

# Admin Features

Product Management: Add, edit, delete products via Django admin
Category Management: Organize products into categories
Order Management: View and update order status
User Management: Manage registered users
Inventory Tracking: Monitor stock levels

# Technologies Used
# Frontend
React 18 - Modern JavaScript library for building user interfaces
Vite - Fast build tool and development server
React Router DOM - Client-side routing
Axios - HTTP client for API requests
Tailwind CSS - Utility-first CSS framework
Lucide React - Beautiful icon library

# Backend
Django 5.0 - High-level Python web framework
Django REST Framework - Powerful toolkit for building Web APIs
Simple JWT - JSON Web Token authentication
SQLite - Lightweight database (development)
Pillow - Python Imaging Library for image handling
CORS Headers - Handle Cross-Origin Resource Sharing

# Accessing the Application
● Frontend (User Interface): http://localhost:5173
● Backend Admin Panel: http://localhost:8000/admin
● API Documentation: http://localhost:8000/api

# Adding Sample Data
1. Login to admin panel at http://localhost:8000/admin with your superuser credentials
2. Add Categories (Electronics, Clothing, Books, etc.)
3. Add Products with details:
  ● Name, Description, Price
  ● Category selection
  ● Stock quantity
  ● Product images

# Testing the Application

Register a new user on the frontend
Browse products on the home page
Search and filter by categories
Click on a product to view details
Add items to cart
Proceed to checkout and enter shipping address
View your orders in the Orders page

Ecommerce_Project/
├── backend/
│   ├── ecommerce/          # Django project settings
│   ├── products/           # Products app
│   │   ├── models.py       # Product & Category models
│   │   ├── serializers.py  # API serializers
│   │   ├── views.py        # API views
│   │   └── admin.py        # Admin configuration
│   ├── orders/             # Orders app
│   │   ├── models.py       # Order, Cart models
│   │   ├── serializers.py  # API serializers
│   │   └── views.py        # API views
│   ├── users/              # Users app
│   │   ├── serializers.py  # User serializers
│   │   └── views.py        # Registration view
│   ├── media/              # Uploaded product images
│   ├── manage.py           # Django management script
│   └── requirements.txt    # Python dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── CartPage.jsx
│   │   │   └── Orders.jsx
│   │   ├── services/       # API service layer
│   │   │   └── api.js
│   │   ├── context/        # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx         # Main App component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── package.json        # Node dependencies
│   ├── vite.config.js      # Vite configuration
│   └── tailwind.config.js  # Tailwind configuration
│
├── .gitignore
└── README.md

# Security Features

 ● JWT Authentication - Secure token-based authentication
 ● Password Hashing - Django's built-in password hashing
 ● CORS Configuration - Controlled cross-origin access
 ● Protected Routes - Frontend route protection
 ● Input Validation - Server-side validation for all inputs
 ● Token Refresh - Automatic token refresh mechanism


#Future Enhancements
 Payment gateway integration (Stripe/PayPal)
 Email notifications for orders
 Product reviews and ratings
 Wishlist functionality
 Advanced search with filters
 Product recommendations
 Multiple product images
 Real-time inventory updates using WebSockets
 Admin dashboard analytics
 Multi-language support

# Author
Akshay Ravindran
GitHub: @Akshaymv03
LinkedIn: https://www.linkedin.com/in/akshay-ravindran-3ba3a9338/?isSelfProfile=true
Email: akshayravindran7@gmail.com
