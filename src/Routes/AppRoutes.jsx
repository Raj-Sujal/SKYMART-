import Authlayouts from "../Layouts/Authlayouts";
import LogIn from "../pages/Login";
import Register from "../pages/Register";
import Mainlayouts from "../Layouts/Mainlayouts";
import Protected from "../Routes/Protected";
import Home from "../pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router";
import About from "../pages/About";
import Cart from "../pages/Cart";

const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Authlayouts />,
      children: [
        {
          index: true,
          element: <LogIn />,
        },
        {
          path: "register",
          element: <Register />,
        },
      ],
    },
    {
      path: "/main",
      element: <Protected />,
      children: [
        {
          path:"",
          element: <Mainlayouts />,
          children: [
            {
              path:"",
              element: <Home />,
            },
            {
              path:'cart',
              element:<Cart />
            },
            {
              path:'about',
              element:<About />
            }

          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;