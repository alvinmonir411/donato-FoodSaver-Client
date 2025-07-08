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
import AllDonations from "../LandingPageComponent/AllDonations";
import DonationDetails from "../LandingPageComponent/DonationDetails";
import RequestDonations from "../Restrunet/RequestDonations";
import FavoritesPage from "../ComonComponent/FavoritesPage";
import TransactionHistory from "../Users/Pages/TransactionHistory";
import MyReviews from "../Users/Pages/MyReviews";
import UserProfile from "../Users/Pages/UserProfile";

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
      { path: "donations", Component: AllDonations },
      {
        path: "donations/:id",
        element: <DonationDetails />,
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
      // fot user
      {
        path: "profile",
        element: <UserProfile />,
      },
      {
        path: "add-donation",
        element: <AddDonate />,
      },
      {
        path: "my-donations",
        Component: MyDonations,
      },
      {
        path: "reviews",
        element: <MyReviews />,
      },
      {
        path: "favorites",
        element: <FavoritesPage />,
      },
      {
        path: "transactions",
        element: <TransactionHistory />,
      },
      {
        path: "user/charity",
        element: (
          <UserPrivetRoute>
            <RequestCharityRole />
          </UserPrivetRoute>
        ),
      },
      // for restrurent
      {
        path: "restaurant/update-donation/:id",
        element: <UpdateDonation />,
      },
      {
        path: "requested-donations",
        element: <RequestDonations />,
      },
      // for admin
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
    ],
  },
]);

export default router;
