import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Checkout = () => {
    const [cartItems, setCartItems] = useState([]);
    const [subtotal, setSubtotal] = useState(0);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        address: "",
        city: "",
        zip: "",
    });

    const navigate = useNavigate();

    useEffect(() => {
        // Fetch cart from localStorage or server
        const token = localStorage.getItem("token");

        const fetchCart = async () => {
            if (token) {
                try {
                    const response = await fetch("http://localhost:5000/api/cart", {
                        headers: { "Authorization": `Bearer ${token}` }
                    });
                    const data = await response.json();
                    setCartItems(data.items || []);
                    calculateSubtotal(data.items || []);
                    return;
                } catch (error) {
                    console.error("Error fetching server cart:", error);
                }
            }

            // Fallback to localStorage
            const localCart = JSON.parse(localStorage.getItem("cart")) || [];
            setCartItems(localCart);
            calculateSubtotal(localCart);
        };

        fetchCart();
    }, []);

    const calculateSubtotal = (items) => {
        const total = items.reduce((sum, item) => {
            return sum + item.product.regularPrice * item.quantity;
        }, 0);
        setSubtotal(total);
    };

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // You could send data to your backend here
        console.log("Order placed:", {
            cartItems,
            formData,
            totalAmount: subtotal,
        });

        alert("Order placed successfully!");
        navigate("/"); // Redirect after success
    };

    return (
        <div className="container mt-5 mb-5">
            <h2 className="text-center mb-4">Checkout</h2>
            <div className="row">
                <div className="col-md-7">
                    <div className="card shadow-sm p-4">
                        <h5 className="mb-3">Billing Details</h5>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Address</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">City</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">ZIP Code</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="zip"
                                        value={formData.zip}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-success w-100 mt-3">
                                Place Order
                            </button>
                        </form>
                    </div>
                </div>

                <div className="col-md-5">
                    <div className="card shadow-sm p-4">
                        <h5 className="mb-3">Order Summary</h5>
                        <ul className="list-group mb-3">
                            {cartItems.map((item) => (
                                <li key={item.product._id} className="list-group-item d-flex justify-content-between">
                                    <div>
                                        <h6 className="my-0">{item.product.productName}</h6>
                                        <small className="text-muted">Qty: {item.quantity}</small>
                                    </div>
                                    <span>${(item.product.regularPrice * item.quantity).toFixed(2)}</span>
                                </li>
                            ))}
                            <li className="list-group-item d-flex justify-content-between">
                                <strong>Total</strong>
                                <strong>${subtotal.toFixed(2)}</strong>
                            </li>
                        </ul>
                        <p className="text-muted">Shipping and taxes will be calculated at checkout.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
