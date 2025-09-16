import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductItem from "../../components/ProductItem"; // Adjust the import path

const CategoryPage = () => {

    const { category } = useParams(); // Get category from URL
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const decodedCategory = decodeURIComponent(category); // Decode spaces back
    useEffect(() => {
        const fetchProductsByCategory = async () => {
            try {
                console.log(`🔹 Fetching products for category: ${category}`);
                const response = await fetch(`http://localhost:5000/api/products/category/${category}`);
    
                console.log("🔍 Full API Response:", response);
    
                if (!response.ok) throw new Error(`Failed to fetch products! Status: ${response.status}`);
    
                const data = await response.json();
                console.log("✅ Category API Response Data:", data);
    
                setProducts(data);
                setError(null);
            } catch (err) {
                console.error("❌ API Error:", err.message);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
    
        fetchProductsByCategory();
    }, [category]);
    
    return (
        <div className="container mt-5">
            <h3 className="section-title">Category: {category}</h3>
            {loading && <p>Loading products...</p>}
            {error && <p className="text-danger">{error}</p>}

            <div className="row">
                {products.length > 0 ? (
                    products.map((product) => (
                        <ProductItem key={product._id} productUid={product._id} />
                    ))
                ) : (
                    <p>No products found for this category.</p>
                )}
            </div>
        </div>
    );
};

export default CategoryPage;
