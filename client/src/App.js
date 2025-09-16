import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import React, { useEffect, useState, createContext } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from "./pages/Cart";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Contact from "./pages/Contact";
import ForgotPassword from "./pages/Forgot Password";
import CategoryPage from "./pages/Category";
import ResetPassword from "./pages/ResetPassword";
import VerifyOTP from "./pages/VerifyOTP";
// import Dashboard from "./admin/pages/Dashboard";
// import UserHome from "./User/pages/Home";


const MyContext = createContext();

function App() {
  const [isOpenProductModal, setIsOpenProductModal] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [isLogin, setIsLogin] = useState(false);
  const [isHeaderFooterShow, setIsHeaderFooterShow] = useState(true);

  useEffect(() => {
    getCountry("https://countriesnow.space/api/v0.1/countries/");
  }, []);

  const getCountry = async (url) => {
    try {
      const response = await axios.get(url);
      setCountryList(response.data.data);
      console.log(response.data.data);
    } catch (error) {
      console.error("Error fetching country data:", error);
    }
  };

  const values = {
    countryList,
    setSelectedCountry,
    selectedCountry,
    isOpenProductModal,
    setIsOpenProductModal,
    isHeaderFooterShow,
    setIsHeaderFooterShow,
    isLogin,
    setIsLogin
  };

  return (
    <BrowserRouter>
      <MyContext.Provider value={values}>
        <MainContent />
      </MyContext.Provider>
    </BrowserRouter>
  );
}

function MainContent() {
  const location = useLocation();
  const { isHeaderFooterShow, setIsHeaderFooterShow } = React.useContext(MyContext);

  useEffect(() => {
    if (location.pathname === "/signIn" || location.pathname === "/signUp") {
      setIsHeaderFooterShow(false);
    } else {
      setIsHeaderFooterShow(true);
    }
  }, [location, setIsHeaderFooterShow]);

  return (
    <>
      {isHeaderFooterShow && <Header />}
      <Routes>
        <Route path="/" exact element={<Home />} />
        <Route path="/cart" exact element={<Cart />} />
        <Route path="/signIn" exact element={<SignIn />} />
        <Route path="/signUp" exact element={<SignUp />} />
        <Route path="/contact" exact element={<Contact />} />
        <Route path="/forgotPassword" exact element={<ForgotPassword />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/product/:productUid" element={<ProductDetails />} />
        <Route path="/reset-password" exact element={<ResetPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
       
        
      </Routes>
      {isHeaderFooterShow && <Footer />}
    </>
  );
}

export default App;
export { MyContext };