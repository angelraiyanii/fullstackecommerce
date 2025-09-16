import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const ProductItem = ({ productUid: propProductUid }) => {
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const productUid = propProductUid || params.productUid || "";

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [isInWishlist, setIsInWishlist] = useState(false);
    const [isInCart, setIsInCart] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [processing, setProcessing] = useState(false);

    const getAuthHeaders = () => {
        const token = localStorage.getItem("token");
        return {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        };
    };

    const handleViewProduct = () => {
        navigate(`/product/${productUid}`);
    };

    // Check if product is in wishlist or cart
    useEffect(() => {
        const checkStatus = () => {
            const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
            const cart = JSON.parse(localStorage.getItem("cart")) || [];
            setIsInWishlist(wishlist.some(item => item._id === productUid));
            setIsInCart(cart.some(item => item.product._id === productUid));
        };
        checkStatus();
    }, [productUid]);

    // Fetch product details
    useEffect(() => {
        if (!productUid.trim()) {
            setError(true);
            setLoading(false);
            return;
        }

        const fetchProduct = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/products/${productUid}`);
                if (!response.ok) throw new Error("Product not found");
                const data = await response.json();
                setProduct(data);
            } catch (err) {
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [productUid]);

    const handleQuantityChange = (e) => {
        setQuantity(parseInt(e.target.value, 10) || 1);
    };

    const imageUrl = product?.productImages?.[0]
        ? `http://localhost:5000/uploads/${product.productImages[0]}`
        : "/images/default-product.jpg";

    const handleAddToCart = async () => {
        if (!product) return;
        const token = localStorage.getItem("token");
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingIndex = cart.findIndex(item => item.product._id === product._id);
        if (existingIndex >= 0) {
            cart[existingIndex].quantity += quantity;
        } else {
            cart.push({ product, quantity });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        setIsInCart(true);
        alert(`${product.productName} added to cart!`);

        try {
            if (token) {
                await fetch("http://localhost:5000/api/cart/add", {
                    method: "POST",
                    headers: getAuthHeaders(),
                    body: JSON.stringify({ productId: productUid, quantity })
                });
            }
        } catch (error) {
            console.error("Server cart error:", error);
        }

        if (window.confirm("View cart now?")) navigate("/cart");
    };

    const handleAddToWishlist = async () => {
        if (!product || processing) return;
        setProcessing(true);
    
        const token = localStorage.getItem("token");
    
        if (!token) {
            alert("Please log in to manage your wishlist.");
            setProcessing(false);
            navigate("/login", { 
                state: { 
                    from: location.pathname,
                    message: "Please login to add items to your wishlist" 
                } 
            });
            return;
        }
        
        try {
            if (isInWishlist) {
                // Remove from server wishlist
                const response = await fetch(`http://localhost:5000/api/wishlist/remove/${product._id}`, {
                    method: "DELETE",
                    headers: getAuthHeaders()
                });
                
                if (!response.ok) {
                    throw new Error("Failed to remove from wishlist");
                }
                
                // Update localStorage
                let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
                wishlist = wishlist.filter(item => item._id !== product._id);
                localStorage.setItem("wishlist", JSON.stringify(wishlist));
                
                setIsInWishlist(false);
                alert("Removed from wishlist!");
            } else {
                // Add to server wishlist
                const response = await fetch("http://localhost:5000/api/wishlist/add", {
                    method: "POST",
                    headers: getAuthHeaders(),
                    body: JSON.stringify({ productId: product._id })
                });
                
                if (!response.ok) {
                    throw new Error("Failed to add to wishlist");
                }
                
                const result = await response.json();
                
                // Update localStorage with the new wishlist
                localStorage.setItem("wishlist", JSON.stringify(result.wishlist || []));
                
                setIsInWishlist(true);
                
                if (window.confirm("Added to wishlist! View your wishlist now?")) {
                    navigate("/wishlist");
                    return;
                }
            }
        } catch (err) {
            console.error("Wishlist operation error:", err);
            alert("Failed to update wishlist. Please check your connection.");
        } finally {
            setProcessing(false);
        }
    };

    if (loading) {
        return (
            <div className="col-md-3 col-sm-6 mb-4">
                <div className="card product-card border-0 shadow-sm p-3">
                    <div className="placeholder-glow">
                        <div className="placeholder col-12 bg-light" style={{ height: "200px" }}></div>
                        <div className="placeholder col-6 bg-secondary mt-2"></div>
                        <div className="placeholder col-8 bg-secondary mt-1"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="col-md-3 col-sm-6 mb-4">
                <div className="alert alert-danger text-center p-3">
                    <strong>❌ Error:</strong> Product not found!
                </div>
            </div>
        );
    }

    return (
        <div className="col-md-3 col-sm-6 mb-4">
            <div className="card product-card border-0 shadow-sm">
                <img
                    src={imageUrl}
                    className="card-img-top rounded"
                    alt={product?.productName || "Product"}
                    style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                    <h5 className="card-title fw-bold">{product?.productName?.trim() || "Unknown Product"}</h5>
                    <p className="card-text text-muted mb-1">
                        Price: <strong>${product?.regularPrice?.toFixed(2) || "N/A"}</strong>
                    </p>
                    <p className={product?.productStock > 0 ? "text-success fw-bold" : "text-danger fw-bold"}>
                        {product?.productStock > 0 ? "✔ In Stock" : "❌ Out of Stock"}
                    </p>
                    
                    {product?.productStock > 0 && (
                        <div className="input-group mb-3">
                            <span className="input-group-text">Qty</span>
                            <input
                                type="number"
                                className="form-control"
                                min="1"
                                max={product.productStock}
                                value={quantity}
                                onChange={handleQuantityChange}
                            />
                        </div>
                    )}
                    
                    <div className="d-flex flex-column gap-2">
                        <button 
                            className={`btn btn-primary w-100 fw-bold mb-2 ${isInCart ? "btn-success" : ""}`}
                            onClick={handleAddToCart}
                            disabled={product?.productStock <= 0}
                        >
                            {isInCart ? "✅ In Cart" : "🛒 Add to Cart"}
                        </button>
                        <button 
                            className={`btn ${isInWishlist ? "btn-danger" : "btn-outline-danger"} w-100 fw-bold mb-2`} 
                            onClick={handleAddToWishlist}
                            disabled={processing}
                        >
                            {processing ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Processing...
                                </>
                            ) : (
                                isInWishlist ? "❤️ Remove from Wishlist" : "❤️ Add to Wishlist"
                            )}
                        </button>
                        <button className="btn btn-outline-primary w-100 fw-bold" onClick={handleViewProduct}>
                            🔍 View Product
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductItem;