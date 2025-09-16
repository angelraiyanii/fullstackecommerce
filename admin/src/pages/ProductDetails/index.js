import React, { useState } from "react";
import { emphasize, styled } from "@mui/material/styles";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Chip from "@mui/material/Chip";
import HomeIcon from "@mui/icons-material/Home";
import Slider from "react-slick";
import { TbBrandCtemplar } from "react-icons/tb";
import { FaTags, FaPalette, FaBox, FaShoppingBag, FaCalendarAlt, FaImage } from "react-icons/fa";
import { IoPricetagOutline } from "react-icons/io5";
import LinearProgress from '@mui/material/LinearProgress';
import { Rating } from "@mui/material";
import { FaReply } from "react-icons/fa";
// Import Slick Styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import UserAvatarImgComponent from "../../components/userAvatarImg";
import Button from '@mui/material/Button';

const StyledBreadcrumb = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.grey[100],
  height: theme.spacing(3),
  fontWeight: theme.typography.fontWeightRegular,
  "&:hover, &:focus": {
    backgroundColor: theme.palette.grey[300],
  },
  "&:active": {
    boxShadow: theme.shadows[1],
    backgroundColor: emphasize(theme.palette.grey[300], 0.12),
  },
}));

const ProductDetails = () => {
  // Active image state for main slider
  const [mainImage, setMainImage] = useState("https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-60-768x691.jpg");

  // Product Images Array
  const images = [
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image-60-768x691.jpg",
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image2-46-768x691.jpg",
    "https://klbtheme.com/bacola/wp-content/uploads/2021/04/product-image3-34-768x691.jpg",
  ];

  // Main Slider Options
  const productSliderOptions = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  // Small Thumbnails Slider Options
  const productSliderSmlOptions = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
  };

  

  return (
    <>
      {/* Breadcrumb Section */}
      <div className="right-content w-100">
        <div className="card shadow border-0 w-100 flex-row p-4">
          <h5 className="mb-0">Product View</h5>

          <Breadcrumbs aria-label="breadcrumb" className="ml-auto breadcrumbs_">
            <StyledBreadcrumb component="a" href="/" label="Dashboard" icon={<HomeIcon fontSize="small" />} />
            <StyledBreadcrumb component="a" href="#" label="Products" />
            <StyledBreadcrumb component="a" href="#" label="Product View" />
          </Breadcrumbs>
        </div>

        {/* Product Details Section */}
        <div className="card productDetailsSection">
          <div className="row">
            {/* Product Image Slider */}
            <div className="col-md-5 p-3">
              <div className="sliderWrapper pt-3 pb-3 pl-4 pr-4">
                <Slider {...productSliderOptions} className="sliderBig mb-2">
                  <div className="item" key="main-image">
                    <img src={mainImage} className="w-100 rounded" alt="Main Product" />
                  </div>
                </Slider>

                <Slider {...productSliderSmlOptions} className="sliderSml">
                  {images.map((img, index) => (
                    <div key={index} className="item" onClick={() => setMainImage(img)} style={{ cursor: "pointer" }}>
                      <img src={img} className="w-100 border rounded" alt={`Thumbnail ${index + 1}`} />
                    </div>
                  ))}
                </Slider>
              </div>
            </div>

            {/* Product Details */}
            <div className="col-md-7 p-3">
              <div className="pt-3 pb-3 pl-4 pr-4">
                <h6 className="mb-3 text-muted" style={{ fontSize: "16px" }}>Product Details</h6>
                <h2 className="fw-bold" style={{ fontSize: "28px", lineHeight: "1.4" }}>
                  Angie’s Boomchickapop Salty Kettle Corn
                </h2>

                <div className="mt-4 productDetails">
                  <div className="row align-items-center mb-2">
                    <div className="col-sm-3 d-flex align-items-center">
                      <TbBrandCtemplar size={20} className="me-2" />
                      <span className="fw-bold">Brand:</span>
                    </div>
                    <div className="col-sm-9">Ecstasy</div>
                  </div>
                  <br />

                  <div className="row align-items-center mb-2">
                    <div className="col-sm-3 d-flex align-items-center">
                      <FaShoppingBag size={16} className="me-2" />
                      <span className="fw-bold">Category:</span>
                    </div>
                    <div className="col-sm-9">Man's</div>
                  </div>
                  <br />

                  <div className="row align-items-center mb-2">
                    <div className="col-sm-3 d-flex align-items-center">
                      <IoPricetagOutline size={16} className="me-2" />
                      <span className="fw-bold">Tags:</span>
                    </div>
                    <div className="col-sm-9">
                      <span className="badge bg-light text-dark me-1">SUITE</span>
                      <span className="badge bg-light text-dark me-1">PARTY</span>
                      <span className="badge bg-light text-dark me-1">DRESS</span>
                      <span className="badge bg-light text-dark me-1">SMART</span>
                      <span className="badge bg-light text-dark me-1">MAN</span>
                    </div>
                  </div>
                  <br />

                  <div className="row align-items-center mb-2">
                    <div className="col-sm-3 d-flex align-items-center">
                      <FaPalette size={16} className="me-2" />
                      <span className="fw-bold">Color:</span>
                    </div>
                    <div className="col-sm-9">
                      <span className="badge bg-danger me-1">RED</span>
                      <span className="badge bg-primary me-1">BLUE</span>
                      <span className="badge bg-light text-dark me-1">WHITE</span>
                    </div>
                  </div>
                  <br />

                  <div className="row align-items-center mb-2">
                    <div className="col-sm-3 d-flex align-items-center">
                      <FaBox size={16} className="me-2" />
                      <span className="fw-bold">Size:</span>
                    </div>
                    <div className="col-sm-9">(68) Piece</div>
                  </div>
                  <br />

                  <div className="row align-items-center mb-2">
                    <div className="col-sm-3 d-flex align-items-center">
                      <FaImage size={16} className="me-2" />
                      <span className="fw-bold">Review:</span>
                    </div>
                    <div className="col-sm-9">(03) Review</div>
                  </div>
                  <br />

                  <div className="row align-items-center">
                    <div className="col-sm-3 d-flex align-items-center">
                      <FaCalendarAlt size={16} className="me-2" />
                      <span className="fw-bold">Published:</span>
                    </div>
                    <div className="col-sm-9">02 Feb 2020</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Description Section */}
          <div className="row">
            <div className="col-md-12 p-3">
              <div className="p-4 prodInfo">
                <h4 className="mt-4 ">Product Description</h4>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
                </p>


                <br/>

                <h4 className="mt-4">Rating Analytics</h4>

                <div className="ratingSection">
                  <div className="ratingrow d-flex align-items-center">
                           <span className="col1">5 star</span>

                           <div className="col2">
                            <div className="progress">
                              <div className="progress-bar" style={{width:'70%'}}></div>
                            </div>

                            

                           </div>
                           &nbsp; 
                           <span className="col3">(22)</span>


                  </div>
                   <br/>
                  
                  <div className="ratingrow d-flex align-items-center">
                           <span className="col1">4 star</span>

                           <div className="col2">
                            <div className="progress">
                              <div className="progress-bar" style={{width:'60%'}}></div>
                            </div>

                            

                           </div>
                           &nbsp; 
                           <span className="col3">(20)</span>


                  </div>
                  <br/>
                 
                  <div className="ratingrow d-flex align-items-center">
                           <span className="col1">3 star</span>

                           <div className="col2">
                            <div className="progress">
                              <div className="progress-bar" style={{width:'50%'}}></div>
                            </div>

                            

                           </div>
                           &nbsp; 
                           <span className="col3">(18)</span>


                  </div>
                  <br/>
               
                  <div className="ratingrow d-flex align-items-center">
                           <span className="col1">2 star</span>

                           <div className="col2">
                            <div className="progress">
                              <div className="progress-bar" style={{width:'40%'}}></div>
                            </div>

                            

                           </div>
                           &nbsp; 
                           <span className="col3">(16)</span>


                  </div>
                  <br/>
                

                  <div className="ratingrow d-flex align-items-center">
                           <span className="col1">1 star</span>

                           <div className="col2">
                            <div className="progress">
                              <div className="progress-bar" style={{width:'30%'}}></div>
                            </div>

                            

                           </div>
                           &nbsp; 
                           <span className="col3">(12)</span>


                  </div>



                </div>

                <br/>

                <div className="customer-review-container">
      <h4 className="mt-4 mb-4 text-center">Customer Reviews</h4>

      <div className="reviewSection p-3 rounded" style={{ backgroundColor: "#f2f2f2" , borderRadius :'20px'}}>
        <div className="reviewsRow">
          <div className="row">
            <div className="col-sm-12 d-flex align-items-start">
              {/* User Avatar */}
              <div className="avatar-container">
                <img
                  src="https://mironcoder-hotash.netlify.app/images/avatar/01.webp"
                  alt="User Avatar"
                  className="rounded-circle border border-primary"
                  style={{ width: "50px", height: "50px" }}
                />
              </div>

              {/* User Info and Review */}
              <div className="info-container pl-3 flex-grow-1">
                <div className="d-flex align-items-center">
                  <h5 className="mb-0">Miron Mahmud</h5>
                  <span className="ml-2 text-muted" style={{ fontSize: "14px" }}>
                    25 minutes ago!
                  </span>
                </div>

                {/* Star Rating */}
                <Rating className="userrating mt-1" name="read-only" value={4.5} precision={0.5} size="small" readOnly />

                {/* Review Text */}
                <p className="mt-2 mb-0" style={{ fontSize: "15px", color: "#333" }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore 
                  fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, 
                  adipisci natus quod magni omnis quas.
                </p>
              </div>

              {/* Reply Button */}
              <div className="ml-auto">
                <Button className="reply btn-blue" style={{ backgroundColor: "#0066ff", border: "none" }}>
                  <FaReply /> &nbsp; Reply
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <br/>

    <div className="customer-review-container">

      <div className="reviewSection p-3 rounded" style={{ backgroundColor: "#f2f2f2" , borderRadius :'20px'}}>
        <div className="reviewsRow">
          <div className="row">
            <div className="col-sm-12 d-flex align-items-start">
              {/* User Avatar */}
              <div className="avatar-container">
                <img
                  src="https://mironcoder-hotash.netlify.app/images/avatar/01.webp"
                  alt="User Avatar"
                  className="rounded-circle border border-primary"
                  style={{ width: "50px", height: "50px" }}
                />
              </div>

              {/* User Info and Review */}
              <div className="info-container pl-3 flex-grow-1">
                <div className="d-flex align-items-center">
                  <h5 className="mb-0">Miron Mahmud</h5>
                  <span className="ml-2 text-muted" style={{ fontSize: "14px" }}>
                    25 minutes ago!
                  </span>
                </div>

                {/* Star Rating */}
                <Rating className="userrating mt-1" name="read-only" value={4.5} precision={0.5} size="small" readOnly />

                {/* Review Text */}
                <p className="mt-2 mb-0" style={{ fontSize: "15px", color: "#333" }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore 
                  fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, 
                  adipisci natus quod magni omnis quas.
                </p>
              </div>

              {/* Reply Button */}
              <div className="ml-auto">
                <Button className="reply btn-blue" style={{ backgroundColor: "#0066ff", border: "none" }}>
                  <FaReply /> &nbsp; Reply
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
   <br/>
    <div className="customer-review-container">

      <div className="reviewSection p-3 rounded" style={{ backgroundColor: "#f2f2f2" , borderRadius :'20px'}}>
        <div className="reviewsRow">
          <div className="row">
            <div className="col-sm-12 d-flex align-items-start">
              {/* User Avatar */}
              <div className="avatar-container">
                <img
                  src="https://mironcoder-hotash.netlify.app/images/avatar/01.webp"
                  alt="User Avatar"
                  className="rounded-circle border border-primary"
                  style={{ width: "50px", height: "50px" }}
                />
              </div>

              {/* User Info and Review */}
              <div className="info-container pl-3 flex-grow-1">
                <div className="d-flex align-items-center">
                  <h5 className="mb-0">Miron Mahmud</h5>
                  <span className="ml-2 text-muted" style={{ fontSize: "14px" }}>
                    25 minutes ago!
                  </span>
                </div>

                {/* Star Rating */}
                <Rating className="userrating mt-1" name="read-only" value={4.5} precision={0.5} size="small" readOnly />

                {/* Review Text */}
                <p className="mt-2 mb-0" style={{ fontSize: "15px", color: "#333" }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore 
                  fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, 
                  adipisci natus quod magni omnis quas.
                </p>
              </div>

              {/* Reply Button */}
              <div className="ml-auto">
                <Button className="reply btn-blue" style={{ backgroundColor: "#0066ff", border: "none" }}>
                  <FaReply /> &nbsp; Reply
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <br/>
    <div className="customer-review-container">

      <div className="reviewSection p-3 rounded" style={{ backgroundColor: "#f2f2f2" , borderRadius :'20px'}}>
        <div className="reviewsRow">
          <div className="row">
            <div className="col-sm-12 d-flex align-items-start">
              {/* User Avatar */}
              <div className="avatar-container">
                <img
                  src="https://mironcoder-hotash.netlify.app/images/avatar/01.webp"
                  alt="User Avatar"
                  className="rounded-circle border border-primary"
                  style={{ width: "50px", height: "50px" }}
                />
              </div>

              {/* User Info and Review */}
              <div className="info-container pl-3 flex-grow-1">
                <div className="d-flex align-items-center">
                  <h5 className="mb-0">Miron Mahmud</h5>
                  <span className="ml-2 text-muted" style={{ fontSize: "14px" }}>
                    25 minutes ago!
                  </span>
                </div>

                {/* Star Rating */}
                <Rating className="userrating mt-1" name="read-only" value={4.5} precision={0.5} size="small" readOnly />

                {/* Review Text */}
                <p className="mt-2 mb-0" style={{ fontSize: "15px", color: "#333" }}>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis quo nostrum dolore 
                  fugiat ducimus labore debitis unde autem recusandae? Eius harum tempora quis minima, 
                  adipisci natus quod magni omnis quas.
                </p>
              </div>

              {/* Reply Button */}
              <div className="ml-auto">
                <Button className="reply btn-blue" style={{ backgroundColor: "#0066ff", border: "none" }}>
                  <FaReply /> &nbsp; Reply
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
              </div>
            </div>
          </div>
      
      
    </div>
        </div>
    </>
  );
};

export default ProductDetails;