import { createBrowserRouter } from "react-router";

import MainLayouts from "../Layouts/MainLayouts";
import Home from "../components/Home/Home";
import ErrorPage from "../components/Errors/ErrorPage";
import Apps from "../components/AllApps/Apps";
import Installation from "../components/Installation/Installation";
import ProductDetailes from "../components/ProductDetailes/ProductDetailes";

const router = createBrowserRouter([
  {
    path:'/',
    element:<MainLayouts/>,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            index:true,
            Component: Home
        },
        {
            path:'/apps',
            Component: Apps
        },
        {
            path:'/installation',
            Component: Installation
        },
       { 
        path:'/product/:id',
        element: <ProductDetailes/>
      }
    ]
  }

 
])

export default router;