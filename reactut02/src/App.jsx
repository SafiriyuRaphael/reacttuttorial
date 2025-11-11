import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";

const App = () => {
  const NavItems = [
    "USD Bloom",
    "Business",
    "Treasury",
    "Developers",
    "Join Us",
  ];
  return (
    <>
      <Header navItems={NavItems} />
      <Main />
      <Footer />
    </>
  );
};

export default App;
