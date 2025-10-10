import { Outlet, useNavigation } from "react-router";
import "./App.css";
import Navigation from "./Component/Navigation";
import Footer from "./Component/Footer";

function App() {
  const navigation = useNavigation();
  return (
    <>
      <div className="flex flex-col">
        <Navigation></Navigation>
        {navigation.state === "loading" && (
          <div className="text-center">
            <span className="loading loading-infinity  w-28 h-28"></span>
          </div>
        )}
        <Outlet></Outlet>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
