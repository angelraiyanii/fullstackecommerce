import React, { useState, useEffect } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const HomeCat = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/categories')
            .then(response => response.json())
            .then(data => {
                console.log("API Response:", data);
                setCategories(data);
                setLoading(false); // ✅ Update loading state here
            })
            .catch(error => {
                console.error('Error fetching categories:', error);
                setLoading(false); // ✅ Ensure loading is set to false even on error
            });
    }, []);
    
    

    
      

    return (
        <section className="homeCat">
            <div className="container">
                <h3 className="mb-3 hd">Featured Categories</h3>
                {loading ? (
                    <p>Loading categories...</p>
                ) : (
                    <Swiper
                        slidesPerView={8}
                        spaceBetween={60}
                        pagination={true}
                        slidesPerGroup={1}
                        modules={[Navigation]}
                        className="mySwiper"
                    >
                        {categories.map((category, index) => (
                            <SwiperSlide key={index}>
                                <div className="item text-center" style={{backgroundColor: category.color }}>
                                <img
                        src={`http://localhost:5000/${category.images[0].replace(/\\/g, "/")}`}
                        alt={category.name}
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                          borderRadius: "5px",
                        }}
                      />                                    
                      <h3>{category.name}</h3>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>
        </section>
    );
};

export default HomeCat;
