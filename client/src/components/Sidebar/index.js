import React, { useState } from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import RangeSlider from 'react-range-slider-input';
import 'react-range-slider-input/dist/style.css';
import { Link } from 'react-router-dom';
import Banner5 from '../../assets/images/banner5.png';
const Sidebar = () => {
    const [value, setValue] = useState([100, 60000]); // Price range state

    return (
        <div className="sidebar">
            
            {/* Product Categories */}
            <div className="filterBox">
                <h6>PRODUCT CATEGORIES</h6>
                <div className="scroll">
                    <ul>
                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="Grocery"
                            />
                        </li>
                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="Beverages"
                            />
                        </li>
                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="Bakery"
                            />
                        </li>
                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="Frozen Foods"
                            />
                        </li>
                    </ul>
                </div>
            </div>

            {/* Filter by Price */}
            <div className="filterBox">
                <h6>FILTER BY PRICE</h6>
                <RangeSlider
                    value={value}
                    onInput={setValue}
                    min={100}
                    max={60000}
                    step={5}
                />
                <div className="d-flex pt-2 pb-2 priceRange">
                    <span>
                        From: <strong className="text-success">Rs: {value[0]}</strong>
                    </span>
                    <span className="ml-auto">
                        To: <strong className="text-dark">Rs: {value[1]}</strong>
                    </span>
                </div>
            </div>

            <div className="filterBox">
                <h6>PRODUCT STATUS</h6>
                <div className="scroll">
                    <ul>
                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="In Stock"
                            />
                        </li>
                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="On sale"
                            />
                        </li>

                        </ul>
                 
                        </div>

                        </div>

                      <div className="filterBox">
                <h6>BRANDS</h6>
                <div className="scroll">
                    <ul>
                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="Frito Lay"
                            />
                        </li>
                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="Nespersso"
                            />
                        </li>

                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="Oreo"
                            />
                        </li>

                        <li>
                            <FormControlLabel
                                className="w-100"
                                control={<Checkbox />}
                                label="Welch's"
                            />
                        </li>

                        </ul>

                        </div>
                        </div>  

                        <br/>

                      <Link to="#"><img src={Banner5} className='w-100'/></Link>  
        </div>
      
    );

};

export default Sidebar;
