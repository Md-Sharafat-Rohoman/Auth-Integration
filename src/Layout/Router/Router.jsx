import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../../components/Home/Home";
import Login from "../../components/Login/Login";
import Registation from "../../components/Registation/Registation";
import Orders from "../../components/Orders/Orders";
import Profile from "../../components/Profile/Profile";
import PrivetRouter from "./PrivetRouter";
import Deshboard from "../../components/Deshboard/Deshboard";


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
        {index: true, Component: Home},
        {
            path: '/login',
            Component: Login
        },
        {
            path: '/registation',
            Component: Registation
        },
        {
            path: '/orders',
            // Component: Orders
            element: <PrivetRouter><Orders></Orders></PrivetRouter>
        },
        {
            path: '/profile',
            Component: Profile
        },
        {
            path: '/deshboard',
            element: <PrivetRouter><Deshboard></Deshboard></PrivetRouter>
        }
    ]
  },
]);


export default router