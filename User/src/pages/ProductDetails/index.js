import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const ProductDetails = () => {
    const { productUid } = useParams();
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
            const response = await fetch(`http://localhost:5000/api/wishlist/check/${productId}`, {
                credentials: 'include' // Include cookies for authentication
            });
            
            if (response.ok) {
                const data = await response.json();
                setWishlistStatus(data.inWishlist);
            }
        } catch (err) {
            console.error("Error checking wishlist status:", err);
        }
    };
    
    // Function to handle adding to wishlist
    const handleAddToWishlist = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/wishlist/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // Include cookies for authentication
                body: JSON.stringify({ productId: productUid })
            });

            if (response.ok) {
                const result = await response.json();
                console.log("❤️ Wishlist update:", result.message);
                setWishlistStatus(true);
                alert(`${product?.productName} added to wishlist!`);
            } else {
                const error = await response.json();
                alert(`Error: ${error.message || 'Failed to add to wishlist'}`);
            }
        } catch (err) {
            console.error("❌ Wishlist API Error:", err);
            alert("Failed to update wishlist. Please try again.");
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
                        <h2 className="fw-bold text-dark mb-3">{product?.productName}</h2>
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
                            <button className="btn btn-lg w-50 shadow-sm fw-bold" style={{ background: "#6a11cb", color: "#fff", borderRadius: "8px" }}>
                                🛒 Add to Cart
                            </button>
                            &nbsp;&nbsp;&nbsp;&nbsp;
                            <button 
                                className="btn btn-lg w-50 shadow-sm fw-bold" 
                                style={{ 
                                    background: wishlistStatus ? "#dc3545" : "#ff416c", 
                                    color: "#fff", 
                                    borderRadius: "8px" 
                                }}
                                onClick={handleAddToWishlist}
                            >
                                {wishlistStatus ? '❤️ In Wishlist' : '❤️ Add to Wishlist'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;