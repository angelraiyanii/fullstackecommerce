import Logo from '../../assets/images/logo.png';
import { Link, useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import CountryDropdown from '../CountryDropdown';
import { FiUser } from "react-icons/fi";
import SearchBox from './SearchBox';
import Navigation from './Navigation';
import { MyContext } from '../../App';
import { useContext, useEffect, useState } from 'react';
import UserAvatarImgComponent from "../userAvatarImg";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Logout from '@mui/icons-material/Logout';
import Settings from '@mui/icons-material/Settings';
import wishlist from '../../assets/images/favorite.png';
import cart from '../../assets/images/shopping-cart.png';
import profile from "../../assets/images/profilePicture-1744472503331.png";
import axios from 'axios';

const Header = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const userMenuOpen = Boolean(anchorEl);
    const [userData, setUserData] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();
    const [wishlistCount, setWishlistCount] = useState(0);

    const handleMenuClick = (event) => setAnchorEl(event.currentTarget);
    const handleCloseMyAccDrop = () => setAnchorEl(null);

    const context = useContext(MyContext);

    // Force check authentication status on every render
    useEffect(() => {
        checkAuthentication();
        
        // Set up interval to check auth status every 5 seconds
        const interval = setInterval(() => {
            checkAuthentication();
        }, 5000);
        
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const fetchWishlistCount = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const response = await axios.get('http://localhost:5000/api/wishlist', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data && response.data.products) {
                    setWishlistCount(response.data.products.length);
                }
            } catch (error) {
                console.error('Error fetching wishlist count:', error);
            }
        };

        fetchWishlistCount();
    }, []);

    // Check for user token and attempt to load user data from multiple sources
    const checkAuthentication = () => {
        try {
            console.log("Checking auth status...");
            
            // Check for token first
            const localToken = localStorage.getItem("userToken");
            const sessionToken = sessionStorage.getItem("userToken");
            
            // Check for token in cookies
            let cookieToken = null;
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.startsWith('userToken=')) {
                    cookieToken = cookie.substring('userToken='.length);
                    break;
                }
            }
            
            // Check global variable
            const globalToken = window.userAuthToken;
            
            const token = localToken || sessionToken || cookieToken || globalToken;
            
            if (!token) {
                console.log("No auth token found");
                setUserData(null);
                setIsAuthenticated(false);
                return false;
            }
            
            console.log("Auth token found:", token.substring(0, 10) + "...");
            
            // Try to get user data from localStorage
            const userInfo = localStorage.getItem("userInfo");
            if (userInfo) {
                try {
                    const parsedUserInfo = JSON.parse(userInfo);
                    console.log("Loaded user data from localStorage:", parsedUserInfo);
                    setUserData(parsedUserInfo);
                    setIsAuthenticated(true);
                    return true;
                } catch (e) {
                    console.error("Error parsing userInfo:", e);
                }
            }
            
            // If we have a token but no userInfo, attempt to fetch user data from API
            fetchUserData(token);
            return true;
        } catch (error) {
            console.error("Error checking authentication:", error);
            return false;
        }
    };
    
    // Fetch user data from API using token
    const fetchUserData = async (token) => {
        try {
            const
             response = await fetch('http://localhost:5000/api/auth/user', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                if (data && data.user) {
                    console.log("Fetched user data from API:", data.user);
                    setUserData(data.user);
                    setIsAuthenticated(true);
                    
                    // Store user info in localStorage for future use
                    localStorage.setItem("userInfo", JSON.stringify(data.user));
                }
            } else {
                console.error("Failed to fetch user data:", response.status);
                setIsAuthenticated(false);
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };

    // Listen for context updates if available
    useEffect(() => {
        if (context && context.userData) {
            console.log("Context userData updated:", context.userData);
            setUserData(context.userData);
            setIsAuthenticated(true);
        }

        if (userData) {
            console.log("User data:", userData);
            // console.log("Profile picture path:", userData.profilePicture);
            // console.log("Final image URL used:", getProfilePicUrl());
        }
    }, [context.userData],[userData]);

    
    // Handle logout
    const handleLogout = () => {
        console.log("Logging out...");
        
        // Clear all stored tokens and user data
        localStorage.removeItem("userToken");
        localStorage.removeItem("userInfo");
        sessionStorage.removeItem("userToken");
        sessionStorage.removeItem("userInfo");
        
        // Clear cookie
        document.cookie = "userToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        
        // Remove global variable if any
        if (window.userAuthToken) {
            delete window.userAuthToken;
        }
        
        // Reset user data in component state
        setUserData(null);
        setIsAuthenticated(false);
        
        // Close the menu
        handleCloseMyAccDrop();
        
        // Update context if available
        if (context && context.setUserData) {
            context.setUserData(null);
        }
        
        // Redirect to home page or login page
        window.location.href = 'http://localhost:3000/signIn/';
    };

    // Navigate to My Account page
    const goToMyAccount = () => {
        handleCloseMyAccDrop();
        navigate('/myaccount');
    };

    // const getProfilePicUrl = () => {
    //     // Always return a valid string (never null)
    //     if (!userData || !userData.profilePicture) {
    //         // Return a default image URL if no user data or no profile picture
    //         return  profile;
    //     }
        
    //     // Return the profile picture regardless of format
    //     return userData.profilePicture;
    // };

    // Get user's display name with fallbacks
    const getDisplayName = () => {
        if (!userData) return "";
        
        if (userData.name) {
            return userData.name;
        }
        
        return "User";
    };

    useEffect(() => {
        console.log("Header render - Authenticated:", isAuthenticated, "userData:", userData);
        // console.log("Profile picture URL:", getProfilePicUrl());
    }, [isAuthenticated, userData]);

    return (
        <>
            <div className="headerWrapper">
                <div className="top-strip bg-blue">
                    <div className="container">
                        <p className="mb-0 mt-0 text-center">Due to the <b>COVID 19</b> epidemic, orders may be processed with a slight delay</p>
                    </div>
                </div>
                <header className="header">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="logoWrapper d-flex align-items-center col-sm-2">
                                <Link to={'/'}><img src={Logo} alt='logo' /></Link>
                            </div>

                            <div className='col-sm-10 d-flex align-items-center part2'>
                                {context.countryList && context.countryList.length !== 0 && <CountryDropdown />}

                                <SearchBox />

                                <div className="myAccWrapper">
                                    {isAuthenticated && userData ? (
                                        // Show user data if logged in
                                        <Button 
                                            className="myAcc d-flex align-items-center" 
                                            onClick={handleMenuClick}
                                            aria-controls={userMenuOpen ? 'account-menu' : undefined}
                                            aria-haspopup="true"
                                            aria-expanded={userMenuOpen ? 'true' : undefined}
                                        >
                                            <div className="userInfo ms-2">
                                                <h4>{getDisplayName()}</h4>
                                                {/* Email removed */}
                                            </div>
                                        </Button>
                                    ) : (
                                        // Show login button if not logged in
                                        <Button className="myAcc d-flex align-items-center" component={Link} to="/signin">
                                            <FiUser size={24} />
                                            <div className="userInfo ms-2">
                                                <h4>Sign In</h4>
                                                <p className="mb-0">Account</p>
                                            </div>
                                        </Button>
                                    )}

                                    {/* User Menu - Only show if user is logged in */}
                                    {isAuthenticated && userData && (
                                        <Menu
                                            anchorEl={anchorEl}
                                            id="account-menu"
                                            open={userMenuOpen}
                                            onClose={handleCloseMyAccDrop}
                                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                        >
                                            <MenuItem onClick={goToMyAccount}>
                                                <ListItemIcon>
                                                    <PersonAdd fontSize="small" />
                                                </ListItemIcon>
                                                My Account
                                            </MenuItem>
                                            
                                            {userData.role === 'admin' && (
                                                <MenuItem onClick={() => {
                                                    handleCloseMyAccDrop();
                                                    navigate('/admin');
                                                }}>
                                                    <ListItemIcon>
                                                        <Settings fontSize="small" />
                                                    </ListItemIcon>
                                                    Admin Panel
                                                </MenuItem>
                                            )}

                                            <MenuItem onClick={handleLogout}>
                                                <ListItemIcon>
                                                    <Logout fontSize="small" />
                                                </ListItemIcon>
                                                Logout
                                            </MenuItem>
                                        </Menu>
                                    )}
                                </div>
                                 &nbsp;
                                &nbsp;

                                <div className="ms-4 wishlist-cart-container d-flex align-items-center">
                                    <Link to="/wishlist" className="me-3 position-relative">
                                        <img src={wishlist} alt="wishlist" height={"40px"} />
                                        {wishlistCount > 0 && (
                                            <span className="wishlist-count">{wishlistCount}</span>
                                        )}
                                    </Link>
                                    &nbsp;
                                    &nbsp;
                                    <Link to="/Cart">
                                        <img src={cart} alt="cart" height={"40px"} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <Navigation />
            </div>
        </>
    );
};

export default Header;