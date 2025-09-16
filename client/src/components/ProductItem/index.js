import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import axios from "axios";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProductItem = ({ productUid: propProductUid }) => {
    const params = useParams();
    const navigate = useNavigate();
    const productUid = propProductUid || params.productUid || "";

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [inWishlist, setInWishlist] = useState(false);

    const handleViewProduct = () => {
        navigate(`/product/${productUid}`);
    };

    useEffect(() => {
        if (!productUid.trim()) {
            console.error("❌ Product UID is missing!");
            setError(true);
            setLoading(false);
            return;
        }

        const fetchProduct = async () => {
            try {
                console.log("🔹 Fetching Product:", productUid);
                const response = await fetch(`http://localhost:5000/api/products/${productUid}`);

                if (!response.ok) throw new Error(`Product not found! Status: ${response.status}`);

                const data = await response.json();
                console.log("✅ API Response Data:", data);

                setProduct(data);
                setError(false);
                checkWishlistStatus(data._id);
            } catch (err) {
                console.error("❌ API Error:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [productUid]);

    const checkWishlistStatus = async (productId) => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const response = await axios.get('http://localhost:5000/api/wishlist', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const isInWishlist = response.data.products.some(
                item => item.productId._id === productId
            );
            setInWishlist(isInWishlist);
        } catch (error) {
            console.error('Error checking wishlist status:', error);
        }
    };

    const handleAddToWishlist = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                toast.info('Please login to add items to your wishlist');
                return;
            }

            if (inWishlist) {
                await axios.delete(`http://localhost:5000/api/wishlist/remove/${product._id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setInWishlist(false);
                toast.success('Product removed from wishlist');
            } else {
                await axios.post('http://localhost:5000/api/wishlist/add', 
                    { productId: product._id },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
                setInWishlist(true);
                toast.success('Product added to wishlist');
            }
        } catch (error) {
            console.error('Error updating wishlist:', error);
            toast.error('Failed to update wishlist');
        }
    };

    // Placeholder Image if No Image Exists
    const imageUrl = product?.productImages?.[0]
        ? `http://localhost:5000/uploads/${product.productImages[0]}`
        : "/images/default-product.jpg";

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
                    <div className="d-flex flex-column gap-2">
                        <button className="btn btn-primary w-100 fw-bold mb-2">🛒 Add to Cart</button>
                        <button 
                            className={`btn ${inWishlist ? 'btn-danger' : 'btn-primary'} w-100 fw-bold mb-2`}
                            onClick={handleAddToWishlist}
                        >
                            {inWishlist ? <FaHeart /> : <FaRegHeart />} Wishlist
                        </button>
                        <button className="btn btn-primary w-100 fw-bold" onClick={handleViewProduct}>
                            🔍 View Product
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductItem;
