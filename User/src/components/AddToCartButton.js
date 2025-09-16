import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../utils/cartSlice';

const AddToCartButton = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addToCart({
            productId: product._id,
            name: product.name,
            price: product.price,
            quantity: 1
        }));
    };

    return (
        <button 
            onClick={handleAddToCart} 
            className="btn btn-primary"
        >
            Add to Cart
        </button>
    );
};

export default AddToCartButton;
