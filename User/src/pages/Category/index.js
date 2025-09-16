import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductItem from "../../components/ProductItem";

const CategoryPage = () => {
    const { category } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    // Fetch all categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/categories');
                if (!response.ok) {
                    throw new Error(`Failed to fetch categories! Status: ${response.status}`);
                }

                const data = await response.json();
                setCategories(data);

                if (category && data.length > 0) {
                    const exactMatch = data.find(cat => cat.name === category);
                    if (!exactMatch) {
                        const caseInsensitiveMatch = data.find(
                            cat => cat.name.toLowerCase() === category.toLowerCase()
                        );

                        if (caseInsensitiveMatch) {
                            navigate(`/category/${caseInsensitiveMatch.name}`, { replace: true });
                            return;
                        }
                    }
                }
            } catch (err) {
                console.error("Error fetching categories:", err);
            }
        };

        fetchCategories();
    }, [category, navigate]);

    // Fetch products by category
    useEffect(() => {
        const fetchProductsByCategory = async () => {
            if (!category) return;

            try {
                setLoading(true);
                let categoryToUse = category;

                if (categories.length > 0) {
                    const matchingCategory = categories.find(
                        cat => cat.name.toLowerCase() === category.toLowerCase()
                    );
                    if (matchingCategory) {
                        categoryToUse = matchingCategory.name;
                    }
                }

                const encodedCategory = encodeURIComponent(categoryToUse);
                const response = await fetch(`http://localhost:5000/api/products/category/${encodedCategory}`);

                if (!response.ok) {
                    throw new Error(`Failed to fetch products! Status: ${response.status}`);
                }

                const data = await response.json();
                setProducts(data);
                setError(null);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError(`Error: ${err.message}. Please check if the category exists.`);
            } finally {
                setLoading(false);
            }
        };

        fetchProductsByCategory();
    }, [category, categories]);

    return (
        <div className="container py-5">
            <h2 className="text-center mb-4 text-primary">
                Category: <span className="text-dark">{decodeURIComponent(category)}</span>
            </h2>

            {loading && (
                <div className="text-center my-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3">Fetching products...</p>
                </div>
            )}

            {error && (
                <div className="alert alert-danger shadow-sm p-4 rounded">
                    <h5 className="mb-3">Oops! Something went wrong.</h5>
                    <p>{error}</p>

                    <div className="mt-4">
                        <strong className="d-block mb-2">Try one of these categories:</strong>
                        <div className="d-flex flex-wrap gap-2">
                            {categories.map(cat => (
                                <a
                                    key={cat._id || cat.id}
                                    href={`/category/${encodeURIComponent(cat.name)}`}
                                    className="badge bg-secondary text-decoration-none px-3 py-2"
                                >
                                    {cat.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {!loading && !error && (
                <div className="row g-4">
                    {products.length > 0 ? (
                        products.map(product => (
                            <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                                <ProductItem productUid={product._id} />
                            </div>
                        ))
                    ) : (
                        <div className="col-12 text-center">
                            <p className="text-muted">No products found in this category.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default CategoryPage;
