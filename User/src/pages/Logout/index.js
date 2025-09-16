import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear tokens from all storage locations
    localStorage.removeItem("userToken");
    sessionStorage.removeItem("userToken");
    document.cookie = "userToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    if (window.userAuthToken) delete window.userAuthToken;

    // Redirect to sign-in page after a short delay
    const timer = setTimeout(() => {
        window.location.href = 'http://localhost:3000/signIn/';

    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="container my-5 text-center">
      <div className="alert alert-info">
        <h4>Logging you out...</h4>
        <p>You'll be redirected to the sign-in page shortly.</p>
      </div>
    </div>
  );
};

export default Logout;
