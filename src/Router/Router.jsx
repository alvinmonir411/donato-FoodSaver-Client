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
import Allusers from "../Admin/Components/Allusers";
import UpdateProfile from "../LinkComponent/UpdateProfile";
import AdminPrivetroute from "../Admin/Pages/AdminPrivetroute";
import HomeDashboard from "../Dashboard/HomeDashboard";
import AddDonate from "../Users/Components/AddDonate";
import RequestCharityRole from "../Users/Pages/RequestCharityRole";
import UserPrivetRoute from "../Users/Pages/UserPrivetRoute";
import CharityRequests from "../Admin/Pages/CharityRequests";
import ManageUsers from "../Admin/Pages/ManageUsers";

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
      { path: "updateProfile", element: <UpdateProfile /> },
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
        path: "user/add-donate",
        element: (
          <UserPrivetRoute>
            <AddDonate />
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
    ],
  },
]);

export default router;
