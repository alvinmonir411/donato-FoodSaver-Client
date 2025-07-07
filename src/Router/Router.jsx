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
        element: (
          <AdminPrivetroute>
            <HomeDashboard />
          </AdminPrivetroute>
        ),
      },
      {
        path: "admin/users",
        element: (
          <AdminPrivetroute>
            <Allusers />
          </AdminPrivetroute>
        ),
      },
    ],
  },
]);

export default router;
