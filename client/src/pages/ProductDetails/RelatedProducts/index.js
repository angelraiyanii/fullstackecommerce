import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import React from "react";
import ProductItem from '../../../components/ProductItem';


const RelatedProducts =(props)=>{

    return(
       <>
        <div className="d-flex align-items-center mt-3">
                            <div className="info w-75">
                                <h3 className="mb-0 hd">{props.title}</h3>
                            </div>

                        </div>
                        <br/>
                        <br/>
                       


                        <div className="product_row  w-80 mt-0">
                        <Swiper
                            slidesPerView={5}
                            spaceBetween={10}
                            navigation={ true}
                            slidesPerGroup={3}
                            modules={[Navigation]}
                            className="mySwiper"
                        >
                                   <SwiperSlide>
                                   <ProductItem/>
                                 </SwiperSlide>   

                                  <SwiperSlide>
                                   <ProductItem/>
                                 </SwiperSlide>  

                                  <SwiperSlide>
                                   <ProductItem/>
                                 </SwiperSlide>  

                                  <SwiperSlide>
                                   <ProductItem/>
                                 </SwiperSlide>    

                                    <SwiperSlide>
                                   <ProductItem/>
                                 </SwiperSlide>   

                                    <SwiperSlide>
                                   <ProductItem/>
                                 </SwiperSlide>           
                                 
                                 <SwiperSlide>
                                   <ProductItem/>
                                 </SwiperSlide>  

                                 <SwiperSlide>
                                   <ProductItem/>
                                 </SwiperSlide>  


                           
                          </Swiper>

                        </div>
       </> 
    )

}

export default RelatedProducts;