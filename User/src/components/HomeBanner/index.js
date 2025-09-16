import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";

const HomeBanner = () => {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/banners");
      setBanners(res.data);
    } catch (error) {
      console.error("Error fetching banners", error);
    }
  };

  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
  };

  return (
    <div className="homeBannerSection">
      <Slider {...settings}>
        {banners.map((banner) => (
          <div className="item" key={banner._id}>
              <img src={`http://localhost:5000${banner.imageUrl}`} alt="Banner" style={{ width: "100%", height: "800px", objectFit: "cover" }} />
              </div>
        ))}
      </Slider>
    </div>
  );
};

export default HomeBanner;
