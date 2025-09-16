import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import { BrowserRouter } from "react-router-dom";
import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Listing from "./pages/Listing";
import Footer from './components/Footer';
import Home from './pages/Home';
import { createContext } from "react";
import axios from 'axios';
import ReactDOM from 'react-dom/client'; // Correct import for React 18
import ProductModal from './components/ProductModal';
import ProductDetails from './pages/ProductDetails';
import Cart  from "./pages/Cart";

import AccountPage from "./pages/MyAccount";
import ResetPassword from "./pages/ResetPassword";
import Contact from "./pages/Contact";
import ChangeProfile from "./pages/Change Profile";
import MyOrders from "./pages/MyOrders";
import CategoryPage from "./pages/Category";
import EditAccount from "./pages/EditAccount";
import Logout from "./pages/Logout";
import ChangePassword from "./pages/ChangePassword";
import Checkout from "./pages/Checkout";
const MyContext=createContext()


function App() {

  const [isOpenProductModal, setisOpenProductModal] = useState(false);


  const[countryList,setCountryList] =useState([]);
  const[selectedCountry,setselectedCountry]=useState('');
  const[isLogin,setIsLogin]=useState(false);
  const [isHeaderFooterShow,setisHeaderFooterShow]=useState(true);
  useEffect(()=>{
    getCountry("https://countriesnow.space/api/v0.1/countries/"
    );
  },[]);

  const getCountry=async(url)=>{
     const responsive=await axios.get(url).then((res)=>{
      setCountryList(res.data.data)
      console.log(res.data.data)
     })
  }

  const values={
      countryList,
      setselectedCountry,
      selectedCountry,
      isOpenProductModal,
      setisOpenProductModal,
      isHeaderFooterShow,
      setisHeaderFooterShow,
      isLogin,
      setIsLogin
  }
  
  return (
    <BrowserRouter>
    <MyContext.Provider value={values}>
      {
        isHeaderFooterShow === true  && <Header/>
      }
    
    <Routes>
      <Route path="/" exact={true} element={<Home/>}/>
      <Route path="/cat/:id" exact={true} element={<Listing/>}/>
      <Route path="/product/:productUid" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route exact={true} path="/myaccount" element={<AccountPage/>}/>
      <Route exact={true} path="/resetPassword" element={<ResetPassword/>}/>
      <Route exact={true} path="/contact" element={<Contact/>}/>
      <Route path="/change-password" element={<ChangePassword />} />      <Route exact={true} path="/changeProfile" element={<ChangeProfile/>}/>
      <Route exact={true} path="/myorders" element={<MyOrders/>}/>
      <Route path="/category/:category" element={<CategoryPage />} />
      <Route path="/edit-account/:id" element={<EditAccount />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/checkout" element={<Checkout />} />
      </Routes>
    {
        isHeaderFooterShow === true  && <Footer/>
      }
    

    {isOpenProductModal && <ProductModal/>
            
    }

    </MyContext.Provider>
    </BrowserRouter>
  );
}

export default App;

export {MyContext};
