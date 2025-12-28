import React from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./pages/Header";
import Navbar from "./pages/Navbar";
import Banner from "./pages/Banner";
//import Description from "./pages/Description";
import About from "./pages/About";
import Review from "./pages/Review";
import CommentSection from "./pages/CommentSection";
import Samosa from "./pages/Samosa";
import Rolls from "./pages/Rolls";
import Kababs from "./pages/Kababs";    
import Other_Products from "./pages/Other_Products";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import Login from "./pages/Login";
import Category from "./pages/Category";

const App = () => {
  return (
    <div>
      {/* Top Section */}
      <Header />
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Banner />
              <About />
              <Review />
              <CommentSection />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* Product Pages */}
        <Route path="/samosas" element={<Samosa />} />
         <Route path="/rolls" element={<Rolls />} />
         <Route path="/kabab" element={<Kababs/>}/>
        <Route path="/other-products" element={<Other_Products />} />

        {/* Authentication Page */}
        <Route path="/login" element={<Login />} />
        <Route path="/categories" element={<Category />} />
      </Routes>
    </div>
  );
};

export default App;
