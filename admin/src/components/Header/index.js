import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from '../../assets/images/logo.png';
import '../../App.css';  
import Button from '@mui/material/Button';
import { MdOutlineMenuOpen, MdOutlineLightMode, MdOutlineShoppingCart, MdOutlineMailOutline } from "react-icons/md";
import { IoIosNotificationsOutline } from "react-icons/io";
import SearchBox from "../SearchBox";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Logout from '@mui/icons-material/Logout';
import Settings from '@mui/icons-material/Settings';
import { IoShieldHalfOutline } from "react-icons/io5";
import { MyContext } from "../../App";
import UserAvatarImgComponent from "../userAvatarImg";
import { FiUser } from "react-icons/fi";

const Header = () => {
    const context = useContext(MyContext);
    const [anchorEl, setAnchorEl] = useState(null);
    const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);
    const [userData, setUserData] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    const userMenuOpen = Boolean(anchorEl);
    const isNotificationOpen = Boolean(notificationAnchorEl);

    const handleMenuClick = (event) => setAnchorEl(event.currentTarget);
    const handleCloseMyAccDrop = () => setAnchorEl(null);

    const handleOpenNotificationsDrop = (event) => setNotificationAnchorEl(event.currentTarget);
    const handleCloseNotificationsDrop = () => setNotificationAnchorEl(null);

    // Force check authentication status on every render
    useEffect(() => {
        checkAuthentication();
        
        // Set up interval to check auth status every 5 seconds
        const interval = setInterval(() => {
            checkAuthentication();
        }, 5000);
        
        return () => clearInterval(interval);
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
            const response = await fetch('http://localhost:5000/api/auth/user', {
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
    }, [context.userData]);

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
        
        // Redirect to login page
        window.location.href = 'http://localhost:3000/signIn/';
    };

    // Extract profile picture URL with fallback options
    // const getProfilePicUrl = () => {
    //     if (!userData) return null;
        
    //     // Check all possible paths for profile picture
    //     if (userData.profilePicture && userData.profilePicture.startsWith('http')) {
    //         return userData.profilePicture;
    //     } else if (userData.profilePicture) {
    //         // Fix: Add a slash between domain and path
    //         return `http://localhost:5000/${userData.profilePicture.replace(/^\//, '')}`;
    //     } else if (userData.profilePic) {
    //         return userData.profilePic;
    //     } else if (userData.avatar) {
    //         return userData.avatar;
    //     }
        
    //     Default fallback
    //     return 'https://mironcoder-hotash.netlify.app/images/avatar/01.webp';
    // };

    // Get user's display name with fallbacks
    const getDisplayName = () => {
        if (!userData) return "User";
        
        if (userData.name) {
            return userData.name;
        } else if (userData.username) {
            return userData.username;
        }
        
        return "User";
    };

    // Get user's username/handle with fallbacks
    const getUserHandle = () => {
        if (!userData) return "@user";
        
        if (userData.username) {
            return `@${userData.username}`;
        } else if (userData.email) {
            // Create a handle from email (before the @ symbol)
            const emailParts = userData.email.split('@');
            return `@${emailParts[0]}`;
        }
        
        return "@user";
    };

    return (
        <header className="d-flex align-items-center">
            <div className="container-fluid w-100">
                <div className="row d-flex align-items-center w-100">
                    {/* Logo Wrapper */}
                    <div className="col-sm-2 part1">
                        <Link to="/">
                            <img src={logo} alt="Company Logo" className="logo" onError={(e) => { e.target.src = 'path/to/fallback.png'; }} />
                        </Link>
                    </div>

                    <div className="col-sm-3 d-flex align-items-center part-2 ps-4">
                        <Button className="rounded-circle mr-3" onClick={() => context.setIsToggleSlider(!context.isToggleSlider)}>
                            <MdOutlineMenuOpen />
                        </Button>
                        <SearchBox />
                    </div>

                    <div className="col-sm-7 d-flex align-items-center justify-content-end part-3">
                        <Button className="rounded-circle mr-3" aria-label="Toggle light mode" onClick={()=>context.setThemeMode(!context.themeMode)}>
                        <MdOutlineLightMode />
                        </Button>
                        
                        {/* Notifications Button */}
                        <Button className="rounded-circle mr-3" aria-label="Toggle notifications" onClick={handleOpenNotificationsDrop}>
                            <IoIosNotificationsOutline />
                        </Button>

                        {/* Notifications Menu */}
                        <Menu
                            anchorEl={notificationAnchorEl}
                            className="notifications dropdown_list"
                            id="notifications"
                            open={isNotificationOpen}
                            onClose={handleCloseNotificationsDrop}
                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                        >
                            <div className="head pl-3 pb-0">
                                <h4>Order (12)</h4>
                            </div>   
                            <Divider className="mb-1" />
                            <div className="scroll">
                                <MenuItem onClick={handleCloseNotificationsDrop}>
                                    <div className="d-flex align-items-center">
                                        <div className="userImg">
                                            <span className="rounded-circle">
                                                {/* <img src="https://mironcoder-hotash.netlify.app/images/avatar/01.webp" alt="User Avatar" /> */}
                                            </span>
                                        </div>
                                        <div className="dropdownInfo">
                                            <h4>
                                                <span>
                                                    <b>abc</b> added to this favorite list
                                                    <b>Leather belt steve madden</b> 
                                                </span>
                                            </h4>
                                            <p className="text-sky mb-0">few seconds ago</p>
                                        </div>
                                    </div>
                                </MenuItem>
                            </div>
                            <div className="pl-3 pr-3 pt-2 pb-1 w-100">
                                <Button className="btn-blue w-100">View all notifications</Button>
                            </div>                            
                        </Menu>

                        {isAuthenticated && userData ? (
                            <div className="myAccWrapper"> 
                                <Button 
                                    className="myAcc d-flex align-items-center"
                                    onClick={handleMenuClick}
                                    aria-controls={userMenuOpen ? 'account-menu' : undefined}
                                    aria-haspopup="true"
                                    aria-expanded={userMenuOpen ? 'true' : undefined}
                                >
                                   {/* <UserAvatarImgComponent img={getProfilePicUrl()}/> */}
                                    <div className="userInfo">
                                        <h4>{getDisplayName()}</h4>
                                        <p className="mb-0">{getUserHandle()}</p>
                                    </div>
                                </Button>

                                {/* User Menu */}
                                <Menu
                                    anchorEl={anchorEl}
                                    id="account-menu"
                                    open={userMenuOpen}
                                    onClose={handleCloseMyAccDrop}
                                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                >
                                    <MenuItem onClick={() => {
                                        handleCloseMyAccDrop();
                                        navigate('/myAccount');
                                    }}>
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
                                  
                                    {/* <MenuItem onClick={handleLogout}>
                                        <ListItemIcon>
                                            <Logout fontSize="small" />
                                        </ListItemIcon>
                                        Logout
                                    </MenuItem> */}
                                </Menu>
                            </div>
                        ) : (
                           <Link to={'/login'}><Button className='btn-blue btn-lg btn-round'>Sign In</Button></Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;