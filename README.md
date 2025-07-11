
# 🍽️ Donato - Local Food Waste Reduction Platform



## 🔐 Admin Login
- **Email:**admin@gamil.com 
- **Password:** asdf123

## 👥 Test Users
- **Restaurant**  
  - Email: restrurent@gmail.com
  - Password: asdf123

- **Charity**  
  - Email: charity@gmail.com  
  - Password: asdf123

---

## 📌 Key Features

1. 🔒 Full Role-Based Dashboard (User, Charity, Restaurant, Admin)
2. 💳 Stripe-integrated Charity Role Request with secure payment & transaction history
3. 🍲 Restaurant donations with add, update, and delete functionality
4. 📦 Charity requests with Accept/Reject, Confirm Pickup, and Review system
5. ⭐ Save to Favorites, Add Reviews, and Feature Donations
6. 📈 Recharts-powered Donation Stats and CountUp animations
7. 🔐 Firebase Auth with JWT, Google Login, and protected routes (no logout on reload!)
8. 🧠 TanStack Query for efficient data fetching and optimistic updates
9. 📍 Search, Sort, and Optional Mapbox Location features
10. 📱 Fully responsive design for mobile, tablet, and desktop

---

## 🛠️ Tech Stack

- **Frontend**: React, Tailwind CSS, React Router, TanStack Query, React Hook Form, Stripe Elements, Framer Motion, Recharts
- **Backend**: Node.js, Express.js, MongoDB (Native Driver), Firebase Admin, Stripe API
- **Auth**: Firebase Authentication, JWT
- **Deployment**: Vercel (client) + Render (server)

---

## 📸 Screenshots

| Home Page            | Dashboard Example     | Stripe Checkout        |
|----------------------|------------------------|-------------------------|
| ![Home](https://i.ibb.co/YFw5yqp/NiceHomeExample.jpg) | ![Dashboard](https://i.ibb.co/ZSHKqYZ/AdminDashboard.png) | ![Stripe](https://i.ibb.co/L5gYWd0/StripeExample.png) |

---

## 📚 How It Works

- Users can explore donations, save favorites, and apply to become a charity.
- Restaurants add surplus food and manage donation requests.
- Charities request, pick up, and review food donations.
- Admins manage users, donations, reviews, and approvals.

---

## 💡 Bonus Features
- Toastify and SweetAlert2 for clean notifications
- Axios interceptor to handle JWT and token errors
- Realtime role updates and status sync
- 404 Not Found page