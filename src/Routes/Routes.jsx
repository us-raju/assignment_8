import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../Pages/Home/Home";
import Allapps from "../Pages/Apps/Allapps";

const router = createBrowserRouter([
  {
    path:"/",
    Component:App,
    children:[
        {
          index:true,
          Component:Home
        },
        {
          path:"/Apps",
          element:<Allapps></Allapps>
        }
    ]
},
])

export default router