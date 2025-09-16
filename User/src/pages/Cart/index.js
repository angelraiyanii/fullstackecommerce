import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";


const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [subtotal, setSubtotal] = useState(0);
    const navigate = useNavigate();

    const handleCheckout = () => {

        navigate("/checkout");
    };
    
    useEffect(() => {
        const fetchCart = async () => {
            try {
                setLoading(true);
                
                // Try to get server cart if user is logged in
                const token = localStorage.getItem("token");
                if (token) {
                    try {
                        const response = await fetch("http://localhost:5000/api/cart", {
                            headers: {
                                "Authorization": `Bearer ${token}`
                            }
                        });
                        
                        if (response.ok) {
                            const data = await response.json();
                            setCartItems(data.items || []);
                            calculateSubtotal(data.items || []);
                            setLoading(false);
                            return;
                        }
                        // If server request fails, fall back to local storage
                    } catch (err) {
                        console.error("Failed to fetch server cart:", err);
                        // Continue to use local storage
                    }
                }
                
                // Get cart from local storage
                const localCart = JSON.parse(localStorage.getItem("cart")) || [];
                setCartItems(localCart);
                calculateSubtotal(localCart);
                setError(null);
            } catch (err) {
                console.error("Error fetching cart:", err);
                setError("Failed to load cart");
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, []);

    const calculateSubtotal = (items) => {
        const total = items.reduce((sum, item) => {
            const price = item.product?.regularPrice || 0;
            const quantity = item.quantity || 0;
            return sum + (price * quantity);
        }, 0);
        
        setSubtotal(total);
    };

    const updateQuantity = async (productId, newQuantity) => {
        if (newQuantity < 1) return;
        
        try {
            // Try to update on server if user is logged in
            const token = localStorage.getItem("token");
            if (token) {
                const response = await fetch(`http://localhost:5000/api/cart/update/${productId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({ quantity: newQuantity })
                });
                
                if (!response.ok) {
                    throw new Error("Failed to update cart");
                }
                
                const data = await response.json();
                setCartItems(data.cart.items);
                calculateSubtotal(data.cart.items);
                return;
            }
            
            // Update local storage cart
            const updatedCart = cartItems.map(item => {
                if (item.product._id === productId) {
                    return { ...item, quantity: newQuantity };
                }
                return item;
            });
            
            localStorage.setItem("cart", JSON.stringify(updatedCart));
            setCartItems(updatedCart);
            calculateSubtotal(updatedCart);
        } catch (error) {
            console.error("Failed to update quantity:", error);
            alert("Failed to update quantity: " + error.message);
        }
    };

    const removeFromCart = async (productId) => {
        try {
            // Try to remove from server if user is logged in
            const token = localStorage.getItem("token");
            if (token) {
                try {
                    const response = await fetch(`http://localhost:5000/api/cart/remove/${productId}`, {
                        method: "DELETE",
                        headers: {
                            "Authorization": `Bearer ${token}`
                        }
                    });
                    
                    if (!response.ok) {
                        const errorData = await response.json();
                        throw new Error(errorData.message || "Failed to remove from cart");
                    }
                    
                    // Instead of relying on the response, fetch the updated cart
                    const updatedCartResponse = await fetch("http://localhost:5000/api/cart", {
                        headers: {
                            "Authorization": `Bearer ${token}`
                        }
                    });
                    
                    if (updatedCartResponse.ok) {
                        const updatedCartData = await updatedCartResponse.json();
                        setCartItems(updatedCartData.items || []);
                        calculateSubtotal(updatedCartData.items || []);
                    } else {
                        throw new Error("Failed to get updated cart");
                    }
                } catch (serverError) {
                    console.error("Server cart operation failed:", serverError);
                    // Fall back to local storage
                    const updatedCart = cartItems.filter(item => item.product._id !== productId);
                    localStorage.setItem("cart", JSON.stringify(updatedCart));
                    setCartItems(updatedCart);
                    calculateSubtotal(updatedCart);
                }
            } else {
                // No token, use local storage
                const updatedCart = cartItems.filter(item => item.product._id !== productId);
                localStorage.setItem("cart", JSON.stringify(updatedCart));
                setCartItems(updatedCart);
                calculateSubtotal(updatedCart);
            }
            
            alert("Item removed from cart!");
        } catch (error) {
            console.error("Failed to remove from cart:", error);
            alert("Failed to remove item from cart: " + (error.message || "Unknown error"));
        }
    };

    const clearCart = async () => {
        try {
            // Try to clear server cart if user is logged in
            const token = localStorage.getItem("token");
            if (token) {
                const response = await fetch("http://localhost:5000/api/cart/clear", {
                    method: "DELETE",
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });
                
                if (!response.ok) {
                    throw new Error("Failed to clear cart");
                }
            }
            
            // Clear local storage cart
            localStorage.setItem("cart", JSON.stringify([]));
            setCartItems([]);
            setSubtotal(0);
            alert("Cart cleared!");
        } catch (error) {
            console.error("Failed to clear cart:", error);
            alert("Failed to clear cart: " + error.message);
        }
    };

    if (loading) {
        return (
            <div className="container mt-5">
                <h2 className="text-center mb-4">My Cart</h2>
                <div className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <h2 className="text-center mb-4">My Cart</h2>
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="container mt-5">
                <h2 className="text-center mb-4">My Cart</h2>
                <div className="text-center p-5 rounded shadow-sm bg-light">
                    <i className="bi bi-cart3 fs-1"></i>
                    <p className="lead mt-3">Your cart is empty</p>
                    <Link to="/" className="btn btn-primary mt-3">Continue Shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5 mb-5">
            <h2 className="text-center mb-4">My Cart</h2>
            
            <div className="row">
                <div className="col-lg-8">
                    <div className="card shadow-sm mb-4">
                        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Cart Items ({cartItems.length})</h5>
                            <button 
                                className="btn btn-outline-danger btn-sm" 
                                onClick={clearCart}
                            >
                                Clear Cart
                            </button>
                        </div>
                        <div className="card-body">
                            {cartItems.map((item) => (
                                <div key={item.product._id} className="row mb-4 border-bottom pb-4">
                                    <div className="col-md-2 col-4">
                                        <img 
                                            src={item.product.productImages?.[0] ? 
                                                `http://localhost:5000/uploads/${item.product.productImages[0]}` : 
                                                "/images/default-product.jpg"
                                            } 
                                            alt={item.product.productName} 
                                            className="img-fluid rounded"
                                        />
                                    </div>
                                    <div className="col-md-6 col-8">
                                        <h6 className="fw-bold mb-1">{item.product.productName}</h6>
                                        <div className="text-muted small">
                                            {item.product.productStock > 0 ? (
                                                <span className="text-success">In Stock</span>
                                            ) : (
                                                <span className="text-danger">Out of Stock</span>
                                            )}
                                        </div>
                                        <p className="mt-2 mb-0">
                                            <span className="fw-bold">${item.product.regularPrice?.toFixed(2)}</span> 
                                            <small className="text-muted"> / each</small>
                                        </p>
                                    </div>
                                    <div className="col-md-4 mt-3 mt-md-0">
                                        <div className="d-flex flex-column gap-2">
                                            <div className="input-group input-group-sm w-75">
                                                <button 
                                                    className="btn btn-outline-secondary" 
                                                    type="button"
                                                    onClick={() => updateQuantity(item.product._id, Math.max(1, item.quantity - 1))}
                                                >
                                                    -
                                                </button>
                                                <input 
                                                    type="text" 
                                                    className="form-control text-center"
                                                    value={item.quantity}
                                                    readOnly
                                                />
                                                <button 
                                                    className="btn btn-outline-secondary" 
                                                    type="button"
                                                    onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-center mt-2">
                                                <span className="fw-bold">
                                                    ${(item.product.regularPrice * item.quantity).toFixed(2)}
                                                </span>
                                                <button 
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => removeFromCart(item.product._id)}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                
                <div className="col-lg-4">
                    <div className="card shadow-sm">
                        <div className="card-header bg-white py-3">
                            <h5 className="mb-0">Order Summary</h5>
                        </div>
                        <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal:</span>
                                <span className="fw-bold">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Shipping:</span>
                                <span className="fw-bold">Calculated at checkout</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Tax:</span>
                                <span className="fw-bold">Calculated at checkout</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <span className="fw-bold">Estimated Total:</span>
                                <span className="fw-bold">${subtotal.toFixed(2)}</span>
                            </div>
                           <button className="btn btn-primary w-100 mb-2" onClick={handleCheckout}>
    Proceed to Checkout
</button>

                            <Link to="/" className="btn btn-outline-secondary w-100">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;