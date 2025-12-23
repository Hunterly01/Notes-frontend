import {createBrowserRouter} from "react-router"
import Login from "../Login/Login";
import Register from "../Register/Register";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Login/>

    },
    {
        path: "/Register",
        element:<Register/>
    }

]);
export default router;