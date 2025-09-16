import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductDetails = () => {
    const { productUid } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [wishlistStatus, setWishlistStatus] = useState(false);

    useEffect(() => {
        const fetchProductDetails = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/products/${productUid}`);
                if (!response.ok) throw new Error("Product not found!");
                const data = await response.json();
                setProduct(data);
                setError(false);
                
                // Check if product is in wishlist
                checkWishlistStatus(data._id);
            } catch (err) {
                console.error("❌ Error fetching product:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        
        fetchProductDetails();
    }, [productUid]);
    
    // Check if product is in user's wishlist
    const checkWishlistStatus = async (productId) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            const response = await fetch(`http://localhost:5000/api/wishlist/check/${productId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                setWishlistStatus(data.inWishlist);
            }
        } catch (err) {
            console.error("Error checking wishlist status:", err);
        }
    };

    const toggleWishlist = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                toast.info("Please login to add items to wishlist");
                navigate("/login");
                return;
            }

            if (wishlistStatus) {
                // Remove from wishlist
                await fetch(`http://localhost:5000/api/wishlist/remove/${product._id}`, {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setWishlistStatus(false);
                toast.success("Product removed from wishlist");
            } else {
                // Add to wishlist
                await fetch("http://localhost:5000/api/wishlist/add", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ productId: product._id })
                });
                setWishlistStatus(true);
                toast.success("Product added to wishlist");
            }
        } catch (err) {
            console.error("Error toggling wishlist:", err);
            toast.error("Failed to update wishlist");
        }
    };

    if (loading) return <div className="text-center mt-5"><strong>Loading product details...</strong></div>;
    if (error) return <div className="text-center text-danger mt-5"><strong>❌ Product not found!</strong></div>;

    const imageUrl = product?.productImages?.[0]
        ? `http://localhost:5000/uploads/${product.productImages[0]}`
        : "/images/default-product.jpg";

    return (
        <div className="container mt-5">
            <div className="card shadow-lg p-4">
                <div className="row d-flex align-items-center">
                    <div className="col-lg-5 text-center">
                        <img src={imageUrl} alt={product?.productName} className="img-fluid rounded shadow-sm" style={{ maxHeight: "800px", objectFit: "cover" }} />
                    </div>
                    <div className="col-lg-7">
                        <div className="d-flex justify-content-between align-items-center">
                            <h2 className="fw-bold text-dark mb-3">{product?.productName}</h2>
                            <button 
                                className="btn btn-outline-danger"
                                onClick={toggleWishlist}
                                style={{ border: "none", background: "none" }}
                            >
                                {wishlistStatus ? <FaHeart size={24} color="red" /> : <FaRegHeart size={24} />}
                            </button>
                        </div>
                        <br/>
                        <p className="text-muted fs-5">{product?.productDesc || "No description available."}</p>
                        <br/>
                        <h5 className="text-secondary"><strong>Brand:</strong> {product?.brand}</h5>
                        <br/>
                        <h5 className="text-secondary"><strong>Category:</strong> {product?.category}</h5>
                        <br/>
                        <h4 className="text-primary fw-bold">Regular Price: ${product?.regularPrice?.toFixed(2) || "N/A"}</h4>
                        <br/>
                        {product?.discountPrice && <h4 className="text-danger fw-bold">Discount Price: ${product?.discountPrice?.toFixed(2)}</h4>}
                        <p className={product?.productStock > 0 ? "text-success fw-bold" : "text-danger fw-bold fs-5"}>
                            {product?.productStock > 0 ? "✔ In Stock" : "❌ Out of Stock"}
                        </p>
                        <br/>
                        <h5><strong>Rating:</strong> {Array.from({ length: 5 }, (_, i) => (
                            <span key={i} style={{ color: i < product?.rating ? "#ffc107" : "#e4e5e9" }}>★</span>
                        ))}</h5>
                        <div className="d-flex gap-3 mt-4">
                            <button className="btn btn-lg w-50 shadow-sm fw-bold" style={{ background: "#6a11cb", color: "#fff", borderRadius: "8px" }}>🛒 Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
