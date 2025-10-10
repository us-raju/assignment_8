import { Outlet } from "react-router";
import "./App.css";
import Navigation from "./Component/Navigation";
import Footer from "./Component/Footer";

function App() {
  return (
    <>
      <div className="flex flex-col">
        <Navigation></Navigation>
        <Outlet></Outlet>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
