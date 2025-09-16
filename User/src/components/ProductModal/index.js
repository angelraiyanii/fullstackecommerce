import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import React, { useContext, useRef } from 'react';
import { MdClose } from "react-icons/md";
import Rating from '@mui/material/Rating';
import { Settings } from '@mui/icons-material';
import Slider from 'react-slick';
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/InnerImageZoom/styles.css';
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import QuantityBox from '../QuantityBox';
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineCompareArrows } from "react-icons/md";
import { MyContext } from '../../App';
import ProductZoom from '../ProductZoom';

const ProductModal = (props) => {

    const zoomSliderBig=useRef();
    const zoomSlider=useRef();

    const goto = (index) =>
    {
        zoomSlider.current.slickGoTo(index);
        zoomSliderBig.current.slickGoTo(index);
    }
    
    var settings2 ={
        dots:false,
        infinite:false,
        speed:700,
        slidesToShow:1,
        slidesToScroll:1,
        fade:false,
        arrows:false,
    };

    var settings ={

        dots:false,
        infinite:false,
        speed:500,
        slidesToShow:5,
        slidesToScroll:1,
        fade:false,
        arrows:true
    };

    const context = useContext(MyContext);

    return (
        <>
            <Dialog open={true} onClose={()=>context.setisOpenProductModal(false)} className="productModal">
             
                  
                    <Button
                        className='close_'
                        onClick={()=>context.setisOpenProductModal(false)}
                        
                    >
                        <MdClose />
                    </Button>

                 
                    <h4 class="mb-2 font-weight-bold">
                    Angie’s Boomchickapop Sweet & Salty Kettle Corn
                    </h4>

                    <div className='d-flex align-items-center'>
                        <div className='d-flex align-items-center mr-4'>
                        <span>Weight:</span>
                        <span className='ml-2'><b>1 kg</b></span>
                        </div>

                        <Rating name="read-only" value={5}size='small' precision={0.5}  readOnly  />

                     

                    
                    </div>
                    <hr/>
                  
                  <div className='row  mt-2 productDetaileModal'>
                     
                     <div className='col-md-5'>
                         <ProductZoom/>
                           </div>

                     <div className='col-md-7'>
                       <div className='d-flex info align-items-center mb-3'>
                          <span className='oldPrice lg mr-2'>$30.00</span>
                          <span className='netPrice text-danger lg'>$25.00</span>
                       </div>

                       <span className='badge bg-success'>IN STOCK</span>

                       <p className='mt-3'>Vivamus adipiscing nisl ut dolor dignissim semper. Nulla luctus malesuada tincidunt. Class aptent taciti sociosqu ad litora torquent</p>

                       <div className='d-flex align-items-center'>
                        <QuantityBox/>
                         
                         <Button className='btn-blue btn-lg btn-big btn-round ml-3'>Add to Cart</Button>
                       </div>

                       <div className='d-flex align-items-center mt-5 actions'>
                        <Button className='btn-round btn-sml' variant='outlined'><FaRegHeart/> &nbsp;ADD TO WISHLIST</Button>
                      
                        <Button className='btn-round btn-sml ml-3' variant='outlined'><MdOutlineCompareArrows/> &nbsp;COMPARE</Button>
                       </div>
  
                     </div>

                   


                  </div>
              
            </Dialog>
        </>
    );
};

export default ProductModal;
