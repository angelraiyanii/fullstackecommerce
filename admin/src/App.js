import React, { useState, createContext, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import './App.css';
import Header from './components/Header';
import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import ProductUpload from './pages/ProductUpload/ProductUpload';
import CategoryAdd from './pages/CategoryAdd/CategoryAdd';
import Category from './pages/Category';
import OrderList from './pages/Orders';
import UserList from './pages/User';
import EditProduct from './pages/Edit Product';
import EditUser from './pages/Edit User';
import AccountPage from './pages/MyAccount';
import ChangePassword from './pages/Change Password';
import ChangeProfile from './pages/Change Profile';
import Contacts from './pages/Contact';
import AddUser from './pages/AddUser';
import AddBanner from './pages/AddBanner';
import BannerList from './pages/BannerList';
import ViewProduct from './pages/ViewProduct';
import ViewCategory from './pages/ViewCategory';
import Logout from './pages/Logout';
import EditAccount from './pages/EditAccount';
import EditBanner from './pages/EditBanner';
const MyContext = createContext(null);

function App() {
    const [isToggleSlider, setIsToggleSlider] = useState(false);
    const [isLogin, setIsLogin] = useState(() => {
        return localStorage.getItem('isLogin') === 'true'|| true;  // Retrieve login status
    });
    const [isHideSidebarAndHeader, setIsHideSidebarAndHeader] = useState(false);
    const [themeMode, setThemeMode] = useState(() => {
        return localStorage.getItem('themeMode') === 'dark'; // Retrieve theme mode
    });

    // Apply theme mode
    useEffect(() => {
        document.body.classList.toggle('dark', themeMode);
        localStorage.setItem('themeMode', themeMode ? 'dark' : 'light');
    }, [themeMode]);

    // Save login status
    useEffect(() => {
        localStorage.setItem('isLogin', isLogin);
    }, [isLogin]);

    // Authentication Protected Route
    const PrivateRoute = ({ element }) => {
        return isLogin ? element : <Navigate to="/login" />;
    };

    const values = { 
        isToggleSlider, 
        setIsToggleSlider,
        isLogin,
        setIsLogin,
        isHideSidebarAndHeader,
        setIsHideSidebarAndHeader, // Ensure this exists
        themeMode,
        setThemeMode
    };
    

    return (
        <BrowserRouter>
            <MyContext.Provider value={values}>  
                {!isHideSidebarAndHeader && <Header />}

                <button onClick={() => setThemeMode(!themeMode)}>Toggle Dark Mode</button>

                <div className='main d-flex'>
                    {!isHideSidebarAndHeader && (
                        <div className={`sidebarWrapper ${isToggleSlider ? 'toggle' : ''}`}>
                            <Sidebar />
                        </div>
                    )}

                    <div className={`content ${isHideSidebarAndHeader ? 'full' : ''} ${isToggleSlider ? 'toggle' : ''}`}>
                        <Routes>
                            <Route path="/" element={<PrivateRoute element={<Dashboard />} />} />
                            <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/signUp" element={<SignUp />} />
                            <Route path="/products" element={<PrivateRoute element={<Products />} />} />
                            <Route path="/product/details" element={<PrivateRoute element={<ProductDetails />} />} />
                            <Route path="/product/upload" element={<PrivateRoute element={<ProductUpload />} />} />
                            <Route path="/category/add" element={<PrivateRoute element={<CategoryAdd />} />} />
                            <Route path="/category" element={<PrivateRoute element={<Category />} />} />
                            <Route path="/addUser" element={<PrivateRoute element={<AddUser />} />} />
                              <Route path="/orders" element={<PrivateRoute element={<OrderList />} />} />
                            <Route path="/users" element={<PrivateRoute element={<UserList />} />} />
                            <Route path="/product/edit" element={<PrivateRoute element={<EditProduct />} />} />
                            <Route path="/user/edit" element={<PrivateRoute element={<EditUser />} />} />
                            <Route path="/myAccount" element={<PrivateRoute element={<AccountPage />} />} />
                            <Route path="/change-password" element={<ChangePassword />} />      <Route exact={true} path="/changeProfile" element={<ChangeProfile/>}/>
                            <Route path="/changeProfile" element={<PrivateRoute element={<ChangeProfile />} />} />
                            <Route path="/contacts" element={<PrivateRoute element={<Contacts />} />} />
                            <Route path="/addBanner" element={<PrivateRoute element={<AddBanner />} />} />
                            <Route path="/bannerList" element={<PrivateRoute element={<BannerList />} />} />
                            <Route path="/product/view/:id" element={<ViewProduct />} />
                            <Route path="/category/view/:id" element={<ViewCategory />} />                            <Route path="/logout" element={<Logout />} />
                            <Route path="/editaccount/:id" element={<EditAccount />} />
                            <Route path="/editBanner/:id" element={<EditBanner />} />

                        </Routes>
                    </div>
                </div>
            </MyContext.Provider>
        </BrowserRouter>
    );
}

export default App;
export { MyContext };
