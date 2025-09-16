import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Wishlist.css';

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }

            const response = await fetch('http://localhost:5000/api/wishlist', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch wishlist');
            }

            const data = await response.json();
            setWishlist(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching wishlist:', error);
            setError('Failed to load wishlist. Please try again later.');
            setLoading(false);
        }
    };

    const removeFromWishlist = async (productId) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/wishlist/remove/${productId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to remove from wishlist');
            }

            setWishlist(wishlist.filter(item => item.productId._id !== productId));
            toast.success('Product removed from wishlist');
        } catch (error) {
            console.error('Error removing from wishlist:', error);
            toast.error('Failed to remove product from wishlist');
        }
    };

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="wishlist-container">
            <h2>My Wishlist</h2>
            {wishlist.length === 0 ? (
                <div className="empty-wishlist">
                    <p>Your wishlist is empty</p>
                    <button onClick={() => navigate('/products')}>Browse Products</button>
                </div>
            ) : (
                <div className="wishlist-items">
                    {wishlist.map((item) => (
                        <div key={item.productId._id} className="wishlist-item">
                            <img 
                                src={`http://localhost:5000/uploads/${item.productId.productImages[0]}`} 
                                alt={item.productId.productName}
                            />
                            <div className="item-details">
                                <h3>{item.productId.productName}</h3>
                                <p>${item.productId.regularPrice}</p>
                                <div className="item-actions">
                                    <button 
                                        className="remove-btn"
                                        onClick={() => removeFromWishlist(item.productId._id)}
                                    >
                                        <FaTrash /> Remove
                                    </button>
                                    <button 
                                        className="view-btn"
                                        onClick={() => navigate(`/product/${item.productId._id}`)}
                                    >
                                        View Product
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Wishlist; 