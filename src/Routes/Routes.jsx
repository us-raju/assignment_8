import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../Pages/Home/Home";
import Allapps from "../Pages/Apps/Allapps";
import InstalledApp from "../Pages/InstalledApp/InstalledApp";
import Error from "../Pages/Error_404/Error";
import NotFound from "../Pages/NotFound/NotFound";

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
        },
        {
          path:"/InstalledApp",
          element:<InstalledApp></InstalledApp>
        },
        {
          path:"/Error",
          element:<Error></Error>
        },
        {
          path:"/NotFound",
          element:<NotFound></NotFound>
        }
    ]
},
])

export default router