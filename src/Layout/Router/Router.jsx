import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../../components/Home/Home";
import Login from "../../components/Login/Login";
import Registation from "../../components/Registation/Registation";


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
        }
    ]
  },
]);


export default router