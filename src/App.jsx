import { Search, ShoppingCart, ChevronDown, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Catagory from "./components/Catagory";
import Footer from "./components/Footer";
import Poster from "./components/Poster";
// import RollingPaperSection from "./components/RollingPaperSection";
import SnacksSection from "./components/SnacksSection";
// import MouthFreshenerSection from "./components/MouthFresheners";
import DrinksSection from "./components/DrinkSection";
import DairyProduct from "./components/DairyProduct";


function App() {

  return (
    <div className="w-full">

      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="pt-2">

        {/* Banner */}
        <Poster />
        <Catagory />
      </div>

      {/* All Sections */}
      <DairyProduct />
      {/* <RollingPaperSection /> */}
      <SnacksSection />
      {/* <MouthFreshenerSection /> */}
      <DrinksSection />

      {/* Footer */}
      <Footer />

    </div>


  );
}

export default App;