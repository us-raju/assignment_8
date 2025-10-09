import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../Pages/Home/Home";
import Allapps from "../Pages/Apps/Allapps";
import InstalledApp from "../Pages/InstalledApp/InstalledApp";
import Error from "../Pages/Error_404/Error";
import AppsDetails from "../Component/AppsDetails";

const router = createBrowserRouter([
  {
    path:"/",
    Component:App,
    errorElement:<Error></Error>,
    children:[
        {
          index:true,
          Component:Home
        },
        {
          path:"/Apps",
          element:<Allapps></Allapps>
        },
        {
          path:"/InstalledApp",
          element:<InstalledApp></InstalledApp>
        },
        {
          path:"/product/:id",
          element:<AppsDetails></AppsDetails>
        },
    ]
},
])

export default router