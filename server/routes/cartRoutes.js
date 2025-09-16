const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const auth = require('../middleware/authMiddleware');

// Create Cart schema
const cartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },
        quantity: {
            type: Number,
            default: 1,
            min: 1
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Create Cart model if it doesn't exist yet
const Cart = mongoose.models.Cart || mongoose.model('Cart', cartSchema);

// Get user's cart with product details
router.get('/', auth, async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.id })
            .populate('items.product');
        
        if (!cart) {
            cart = { items: [] };
        }
        
        res.status(200).json(cart);
    } catch (error) {
        console.error('Cart fetch error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Add item to cart
router.post('/add', auth, async (req, res) => {
    try {
        console.log('📌 Add to cart request body:', req.body);
        
        const { productId, quantity = 1 } = req.body;
        
        // Validate request
        if (!productId) {
            return res.status(400).json({ message: 'Product ID is required' });
        }
        
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({ message: 'Invalid product ID format' });
        }
        
        // Find user's cart or create new one
        let cart = await Cart.findOne({ userId: req.user.id });
        
        if (!cart) {
            // Create new cart if none exists
            cart = new Cart({
                userId: req.user.id,
                items: [{ product: productId, quantity }]
            });
        } else {
            // Check if product already exists in cart
            const itemIndex = cart.items.findIndex(
                item => item.product.toString() === productId
            );
            
            if (itemIndex > -1) {
                // If item exists, update quantity
                cart.items[itemIndex].quantity += quantity;
            } else {
                // If item doesn't exist, add new item
                cart.items.push({ product: productId, quantity });
            }
            
            // Update the updated timestamp
            cart.updatedAt = Date.now();
        }
        
        const savedCart = await cart.save();
        
        // Populate product details before sending response
        const populatedCart = await Cart.findById(savedCart._id)
            .populate('items.product');
        
        console.log('📌 Cart saved successfully');
        
        res.status(200).json({ 
            message: 'Product added to cart', 
            cart: populatedCart 
        });
    } catch (error) {
        console.error('❌ ADD TO CART ERROR:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update item quantity in cart
router.put('/update/:productId', auth, async (req, res) => {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;
        
        // Validate
        if (!quantity || quantity < 1) {
            return res.status(400).json({ message: 'Quantity must be at least 1' });
        }
        
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({ message: 'Invalid product ID format' });
        }
        
        const cart = await Cart.findOne({ userId: req.user.id });
        
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }
        
        // Find the item in cart
        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );
        
        if (itemIndex === -1) {
            return res.status(404).json({ message: 'Product not found in cart' });
        }
        
        // Update quantity
        cart.items[itemIndex].quantity = quantity;
        cart.updatedAt = Date.now();
        
        await cart.save();
        
        // Populate product details before sending response
        const updatedCart = await Cart.findById(cart._id)
            .populate('items.product');
            
        res.status(200).json({ 
            message: 'Cart updated successfully',
            cart: updatedCart
        });
    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Remove item from cart
// Remove item from cart
// Remove item from cart
router.delete('/remove/:productId', auth, async (req, res) => {
    try {
        const { productId } = req.params;
        
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({ message: 'Invalid product ID format' });
        }
        
        let cart = await Cart.findOne({ userId: req.user.id });
        
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }
        
        // Remove product from cart
        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );
        
        cart.updatedAt = Date.now();
        await cart.save();
        
        // Populate product details
        cart = await Cart.findById(cart._id).populate('items.product');
        
        res.status(200).json({ 
            message: 'Product removed from cart',
            cart: cart
        });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({ 
            message: error.message || 'Server error' 
        });
    }
});
// Clear cart
router.delete('/clear', auth, async (req, res) => {
    try {
        await Cart.findOneAndUpdate(
            { userId: req.user.id },
            { items: [], updatedAt: Date.now() }
        );
        
        res.status(200).json({ message: 'Cart cleared' });
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;