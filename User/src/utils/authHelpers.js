// utils/authHelpers.js

// Set user data in localStorage
export const setUserData = (userData) => {
    if (!userData) return false;
    
    try {
      localStorage.setItem("userId", userData._id);
      localStorage.setItem("userRole", userData.role || "user");
      localStorage.setItem("userData", JSON.stringify(userData));
      return true;
    } catch (error) {
      console.error("Error saving user data to localStorage:", error);
      return false;
    }
  };
  
  // Get user data from localStorage
  export const getUserData = () => {
    try {
      const userDataString = localStorage.getItem("userData");
      return userDataString ? JSON.parse(userDataString) : null;
    } catch (error) {
      console.error("Error parsing user data from localStorage:", error);
      return null;
    }
  };
  
  // Check if user is logged in
  export const isAuthenticated = () => {
    return !!localStorage.getItem("userToken") && !!localStorage.getItem("userId");
  };
  
  // Clear user data on logout
  export const clearUserData = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userId");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userData");
  };