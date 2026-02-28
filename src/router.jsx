import { createBrowserRouter } from "react-router-dom";

import Home from "./pages/Home"
import Layout from "./Layout/Layout";

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
                path: "",
                element: <Home/>
            },
        ]
    },
])

export default myRouter


