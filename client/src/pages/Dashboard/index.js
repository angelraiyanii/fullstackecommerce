import React, { useEffect, useState } from "react";
import HomeBanner from "../../components/HomeBanner";
import HomeCat from "../../components/HomeCat";
import ProductItem from "../../components/ProductItem";
import { GoMail } from "react-icons/go";
import Button from "@mui/material/Button";
import coupon from "../../assets/images/coupon.png";

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                console.log("🔹 Fetching Products...");
                const response = await fetch("http://localhost:5000/api/products");
                if (!response.ok) throw new Error(`Failed to fetch products! Status: ${response.status}`);
                const data = await response.json();
                console.log("✅ API Response Data:", data);
                setProducts(data);
                setError(null);
            } catch (err) {
                console.error("❌ API Error:", err.message);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <>
            {/* Use the Dashboard Header */}
          

            <HomeBanner />
            <HomeCat />

            <section className="homeProducts">
                <div className="container">
                    <div className="row">
                        <div className="section-header mt-5 d-flex justify-content-between align-items-center">
                            <h3 className="section-title">NEW PRODUCTS</h3>
                        </div>
                        <div className="row">
                            {products.slice(0, 8).map((product) => (
                                <ProductItem key={product._id} productUid={product._id} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="newsLetterSection">
                <div className="container d-flex align-items-center justify-content-between">
                    <div>
                        <h3 className="newsletter-title">Join our newsletter and get...</h3>
                        <form className="newsletter-form">
                            <GoMail className="mail-icon" />
                            <input type="email" placeholder="Your email address" />
                            <Button className="subscribe-btn">Subscribe</Button>
                        </form>
                    </div>
                    <img src={coupon} alt="Coupon" className="newsletter-img" />
                </div>
            </section>
        </>
    );
};

export default Dashboard;
