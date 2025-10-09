import { Outlet } from "react-router";
import "./App.css";
import Navigation from "./Component/Navigation";
import Footer from "./Component/Footer";
import AppsDetails from "./Component/AppsDetails";

function App() {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Navigation></Navigation>
        <Outlet></Outlet>
        {/* <AppsDetails></AppsDetails> */}
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
