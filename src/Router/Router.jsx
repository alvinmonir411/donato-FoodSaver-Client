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
import CharityFavorites from "./../Charity/CharityFavorites";
import FeatureDonations from "./../Admin/Pages/FeatureDonations";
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
        element: (
          <PrivateRoute>
            <HomeDashboard />
          </PrivateRoute>
        ),
      },

      // =============================
      // 🔒 User Role Protected Routes
      // =============================
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <UserPrivetRoute>
              <UserProfile />
            </UserPrivetRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "reviews",
        element: (
          <PrivateRoute>
            <UserPrivetRoute>
              <MyReviews />
            </UserPrivetRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "favorites",
        element: (
          <PrivateRoute>
            <UserPrivetRoute>
              <FavoritesPage />
            </UserPrivetRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "transactions",
        element: (
          <PrivateRoute>
            <PrivateRoute></PrivateRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "user/charity",
        element: (
          <PrivateRoute>
            <UserPrivetRoute>
              <RequestCharityRole />
            </UserPrivetRoute>
          </PrivateRoute>
        ),
      },

      // =============================
      // 🧑‍🍳 Restaurant Role Protected Routes
      // =============================

      {
        path: "my-donations",
        element: (
          <PrivateRoute>
            <RestaurantPrivateRoute>
              <MyDonations />
            </RestaurantPrivateRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "restaurant-profile",
        element: (
          <PrivateRoute>
            <RestaurantPrivateRoute>
              <RestrurentProfile />
            </RestaurantPrivateRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "add-donation",
        element: (
          <PrivateRoute>
            <RestaurantPrivateRoute>
              <AddDonate />
            </RestaurantPrivateRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "restaurant/update-donation/:id",
        element: (
          <PrivateRoute>
            <RestaurantPrivateRoute>
              <UpdateDonation />
            </RestaurantPrivateRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "requested-donations",
        element: (
          <PrivateRoute>
            <RestaurantPrivateRoute>
              <RequestDonations />
            </RestaurantPrivateRoute>
          </PrivateRoute>
        ),
      },

      // =============================
      // 🛡️ Admin Role Protected Routes
      // =============================
      {
        path: "admin/profile",
        element: (
          <PrivateRoute>
            <AdminPrivetroute>
              <Adminprofile />
            </AdminPrivetroute>
          </PrivateRoute>
        ),
      },

      {
        path: "admin/charity-requests",
        element: (
          <PrivateRoute>
            <AdminPrivetroute>
              <CharityRequests />
            </AdminPrivetroute>
          </PrivateRoute>
        ),
      },
      {
        path: "admin/assign-role",
        element: (
          <PrivateRoute>
            <AdminPrivetroute>
              <ManageUsers />
            </AdminPrivetroute>
          </PrivateRoute>
        ),
      },
      {
        path: "admin/manage-donations",
        element: (
          <PrivateRoute>
            <AdminPrivetroute>
              <ManageDonations />
            </AdminPrivetroute>
          </PrivateRoute>
        ),
      },
      {
        path: "admin/feature-donations",
        element: (
          <PrivateRoute>
            <AdminPrivetroute>
              <FeatureDonations />
            </AdminPrivetroute>
          </PrivateRoute>
        ),
      },

      // =============================
      // ❤️ Charity Role Protected Routes
      // =============================
      {
        path: "charity/profile",
        element: (
          <PrivateRoute>
            <PrivetCharityRoute>
              <CharityProfile />
            </PrivetCharityRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "charity/requests",
        element: (
          <PrivateRoute>
            <PrivetCharityRoute>
              <MyRequests />
            </PrivetCharityRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "charity/pickups",
        element: (
          <PrivateRoute>
            <PrivetCharityRoute>
              <MyPickups />
            </PrivetCharityRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "charity/received",
        element: (
          <PrivateRoute>
            <PrivetCharityRoute>
              <ReceivedDonations />
            </PrivetCharityRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "charity/transactions",
        element: (
          <PrivateRoute>
            <PrivetCharityRoute>
              <CharityTransactions />
            </PrivetCharityRoute>
          </PrivateRoute>
        ),
      },
      {
        path: "charity/Favoraite",
        element: (
          <PrivateRoute>
            <PrivetCharityRoute>
              <CharityFavorites />
            </PrivetCharityRoute>
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default router;
