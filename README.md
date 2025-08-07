# 🍽️ Donato - Local Food Waste Reduction Platform

---

# 🥗 Donato - Local Food Waste Reduction Platform

Donato is a full-stack MERN application that connects restaurants with surplus food to charities in need. The platform empowers communities to reduce food waste, support charities, and promote sustainability — all while being secure, responsive, and user-friendly.

## 🌐 Live Website

🔗 https://donatofoodsaver.netlify.app/

## 🔐 Admin Login Credentials

- **Email:** admin@gmail.com
- **Password:** asdf123

## 👥 Test Accounts

### Restaurant

- **Email:** restrurent@gmail.com
- **Password:** asdf123

### Charity

- **Email:** charity@gmail.com
- **Password:** asdf123

---

## 🚀 Tech Stack

- **Frontend:** React.js, Tailwind CSS, DaisyUI, Tanstack Query, React Hook Form, Stripe.js, Firebase Auth
- **Backend:** Express.js, MongoDB (Native Driver), Firebase Admin, JWT, Stripe
- **Other Tools:** Swiper.js, React Toastify, Recharts, SweetAlert2

---

## ✨ Features

1. **Role-based Platform**: Supports Users, Restaurants, Charities, and Admins with dedicated dashboards.
2. **Stripe Integration**: One-time payment for Charity role requests using secure Stripe Elements.
3. **Donation Flow**: Restaurants add food, Charities request and confirm pickups, Admins verify.
4. **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices.
5. **Authentication**: Firebase Auth with Google login and email/password support.
6. **JWT Security**: JSON Web Tokens stored securely and used for protected API access.
7. **Favorites & Reviews**: Users and Charities can favorite donations and submit reviews.
8. **Admin Tools**: Manage users, verify donations, approve charity roles, view reports and feature donations.
9. **Donation Analytics**: Visual charts for donation types and quantities (Restaurant Dashboard).
10. **Alerts & Notifications**: SweetAlert2 and React Toastify used across all CRUD operations and actions.

---

## 🏠 Website Pages

### Public

- Home Page with Banner, Featured Donations, Latest Charity Requests, Community Stories
- 404 Not Found Page

### Private (JWT Protected)

- **All Donations Page**
- **Donation Details Page**
- **User Dashboard** (Favorites, Reviews, Role Request, etc.)
- **Restaurant Dashboard** (Add/Manage Donations, Requests)
- **Charity Dashboard** (My Requests, My Pickups, Transactions)
- **Admin Dashboard** (Manage Roles, Donations, Users, Requests, Reports)

---

## 📊 Dashboards Overview

### 👤 User Dashboard

- View & manage profile
- Request to become a charity (via Stripe payment)
- Favorite donations & track them
- Submit and manage reviews
- View role request transaction history

### 🍽️ Restaurant Dashboard

- Add and manage surplus food donations
- View and respond to donation requests from charities
- View donation statistics via charts

### ❤️ Charity Dashboard

- Request donations and manage their status
- Confirm pickups and review donations
- View received donations and transactions

### 🛠️ Admin Dashboard

- Verify or reject donations
- Assign roles to users manually
- Approve or reject charity role requests
- Feature specific donations on the homepage
- Manage all donation requests and user accounts

---

## 🔐 Authentication & Security

- **JWT-Based Protected Routes**: Users stay logged in after reloads
- **Environment Variables** used to hide:
  - MongoDB URI
  - Stripe API Keys
  - Firebase Config
- **Axios Interceptor**: Handles token expiry or unauthorized access (401)
