import { createBrowserRouter } from "react-router-dom";

import Root from "../RootLayout/Root";
import Home from "../Home/Home";
import About from "../LinkComponent/About";
import Services from "../LinkComponent/Services";
import Contact from "../LinkComponent/Contact";
import RegisterPage from "../Authinticationpage/RegisterPage";
import Login from "../Authinticationpage/Login";
import NotFoundPage from "../Erore_page/NotFoundPage";
import Dashboard from "../Dashboard/Dashboard";
import AdminPrivetroute from "../Admin/Pages/AdminPrivetroute";
import HomeDashboard from "../Dashboard/HomeDashboard";
import RequestCharityRole from "../Users/Pages/RequestCharityRole";
import UserPrivetRoute from "../Users/Pages/UserPrivetRoute";
import CharityRequests from "../Admin/Pages/CharityRequests";
import ManageUsers from "../Admin/Pages/ManageUsers";
import AddDonate from "./../Shared/AddDonate";
import MyDonations from "../Shared/MyDonations";
import UpdateDonation from "../Restrunet/UpdateDonation";
import ManageDonations from "../Admin/Pages/ManageDonations";
import DonationDetails from "../LandingPageComponent/DonationDetails";
import RequestDonations from "../Restrunet/RequestDonations";
import FavoritesPage from "../ComonComponent/FavoritesPage";
import TransactionHistory from "../Users/Pages/TransactionHistory";
import MyReviews from "../Users/Pages/MyReviews";
import UserProfile from "../Users/Pages/UserProfile";
import AllDonations from "./../LandingPageComponent/AllDonations";
import RestaurantPrivateRoute from "../Restrunet/RestaurantPrivateRoute";
import PrivateRoute from "../PrivetRoute/PrivateRoute";
import RestrurentProfile from "../Restrunet/RestrurentProfile";
import PrivetCharityRoute from "./../Charity/PrivetCharityRoute";
import CharityProfile from "./../Charity/CharityProfile";
import MyRequests from "./../Charity/MyRequests";
import MyPickups from "./../Charity/MyPickups";
import ReceivedDonations from "./../Charity/ReceivedDonations";
import CharityTransactions from "./../Charity/CharityTransactions ";
import { Elements } from "@stripe/react-stripe-js";
import CharityFavorites from "./../Charity/CharityFavorites";

import FeatureDonations from "./../Admin/Pages/FeatureDonations";
import DonationStats from "../Restrunet/DonationStats";
import Adminprofile from "../Admin/Pages/Adminprofile";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <NotFoundPage />,
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "services", element: <Services /> },
      { path: "contact", element: <Contact /> },
      {
        path: "donations",
        element: (
          <PrivateRoute>
            <AllDonations />
          </PrivateRoute>
        ),
      },
      {
        path: "donations/:id",
        element: (
          <PrivateRoute>
            <DonationDetails />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
    children: [
      {
        index: true,
        element: <HomeDashboard />,
      },

      // =============================
      // 🔒 User Role Protected Routes
      // =============================
      {
        path: "profile",
        element: (
          <UserPrivetRoute>
            <UserProfile />
          </UserPrivetRoute>
        ),
      },
      {
        path: "reviews",
        element: (
          <UserPrivetRoute>
            <MyReviews />
          </UserPrivetRoute>
        ),
      },
      {
        path: "favorites",
        element: (
          <UserPrivetRoute>
            <FavoritesPage />
          </UserPrivetRoute>
        ),
      },
      {
        path: "transactions",
        element: (
          <UserPrivetRoute>
            <TransactionHistory />
          </UserPrivetRoute>
        ),
      },
      {
        path: "user/charity",
        element: (
          <UserPrivetRoute>
            <RequestCharityRole />
          </UserPrivetRoute>
        ),
      },

      // =============================
      // 🧑‍🍳 Restaurant Role Protected Routes
      // =============================

      {
        path: "my-donations",
        element: (
          <RestaurantPrivateRoute>
            <MyDonations />
          </RestaurantPrivateRoute>
        ),
      },
      {
        path: "restaurant-profile",
        element: (
          <RestaurantPrivateRoute>
            <RestrurentProfile />
          </RestaurantPrivateRoute>
        ),
      },
      {
        path: "add-donation",
        element: (
          <RestaurantPrivateRoute>
            <AddDonate />
          </RestaurantPrivateRoute>
        ),
      },
      {
        path: "restaurant/update-donation/:id",
        element: (
          <RestaurantPrivateRoute>
            <UpdateDonation />
          </RestaurantPrivateRoute>
        ),
      },
      {
        path: "requested-donations",
        element: (
          <RestaurantPrivateRoute>
            <RequestDonations />
          </RestaurantPrivateRoute>
        ),
      },

      // =============================
      // 🛡️ Admin Role Protected Routes
      // =============================
      {
        path: "admin/profile",
        element: (
          <AdminPrivetroute>
            <Adminprofile />
          </AdminPrivetroute>
        ),
      },

      {
        path: "admin/users",
        element: <AdminPrivetroute></AdminPrivetroute>,
      },
      {
        path: "admin/charity-requests",
        element: (
          <AdminPrivetroute>
            <CharityRequests />
          </AdminPrivetroute>
        ),
      },
      {
        path: "admin/assign-role",
        element: (
          <AdminPrivetroute>
            <ManageUsers />
          </AdminPrivetroute>
        ),
      },
      {
        path: "admin/manage-donations",
        element: (
          <AdminPrivetroute>
            <ManageDonations />
          </AdminPrivetroute>
        ),
      },
      {
        path: "admin/feature-donations",
        element: (
          <AdminPrivetroute>
            <FeatureDonations />
          </AdminPrivetroute>
        ),
      },

      // =============================
      // ❤️ Charity Role Protected Routes
      // =============================
      {
        path: "charity/profile",
        element: (
          <PrivetCharityRoute>
            <CharityProfile />
          </PrivetCharityRoute>
        ),
      },
      {
        path: "charity/requests",
        element: (
          <PrivetCharityRoute>
            <MyRequests />
          </PrivetCharityRoute>
        ),
      },
      {
        path: "charity/pickups",
        element: (
          <PrivetCharityRoute>
            <MyPickups />
          </PrivetCharityRoute>
        ),
      },
      {
        path: "charity/received",
        element: (
          <PrivetCharityRoute>
            <ReceivedDonations />
          </PrivetCharityRoute>
        ),
      },
      {
        path: "charity/transactions",
        element: (
          <PrivetCharityRoute>
            <CharityTransactions />
          </PrivetCharityRoute>
        ),
      },
      {
        path: "charity/Favoraite",
        element: (
          <PrivetCharityRoute>
            <CharityFavorites />
          </PrivetCharityRoute>
        ),
      },
    ],
  },
]);

export default router;
