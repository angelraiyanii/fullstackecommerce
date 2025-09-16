import Sidebar from "../../components/Sidebar";
import Button from '@mui/material/Button';
import { LuMenu } from "react-icons/lu";
import { PiCirclesFour } from "react-icons/pi";
import { CgMenuGridO } from "react-icons/cg";
import { CgMenuGridR } from "react-icons/cg";
import { FaAngleDown } from "react-icons/fa6";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState } from "react";
import ProductItem from '../../components/ProductItem';
import Pagination from '@mui/material/Pagination';

const Listing=()=>{
 
    const [productView,setProductView]=useState('four');
    const [anchorEl, setAnchorEl] = useState(null);
    const openDropdown = Boolean(anchorEl);
    const handleClick = (event)=>{setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };


    return(
        <>

         <section className="product_Listing_page">
            <div className="container">
                <div className="productListing d-flex">
                    <Sidebar/>

                    <div className="content_right">
                     <img src="https://klbtheme.com/bacola/wp-content/uploads/2021/08/bacola-banner-18.jpg" className="w-100" style={{borderRadius:'8px'}}/>

<div className="showBy mt-3 mb-3 d-flex align-items-center justify-content-between">
    <div className="btnWrapper d-flex align-items-center">
        <Button className={productView==='one' && 'act'} onClick={()=>setProductView('one')}><LuMenu/></Button>
        <Button  onClick={()=>setProductView('two')}><PiCirclesFour/></Button>
        <Button className={productView==='three' && 'act'}  onClick={()=>setProductView('three')}><CgMenuGridO/></Button>
        <Button  onClick={()=>setProductView('four')}><CgMenuGridR/></Button>
    </div>
    <div className="showByFilter">
        <Button className={productView==='four' && 'act'} onClick={handleClick}>
            Show 9 <FaAngleDown />
        </Button>
        <Menu
            className="w-100 showPerPageDropdown"
            id="basic-menu"
            anchorEl={anchorEl}
            open={openDropdown}
            onClose={handleClose}
            MenuListProps={{
                'aria-labelledby': 'basic-button',
            }}
        >
            <MenuItem onClick={handleClose}>10</MenuItem>
            <MenuItem onClick={handleClose}>20</MenuItem>
            <MenuItem onClick={handleClose}>30</MenuItem>
            <MenuItem onClick={handleClose}>40</MenuItem>
            <MenuItem onClick={handleClose}>50</MenuItem>
            <MenuItem onClick={handleClose}>60</MenuItem>


        </Menu>
    </div>
</div>

          <div className="productListing">
            <ProductItem itemView={productView}/>
            <ProductItem  itemView={productView}/>
            <ProductItem  itemView={productView}/>
            <ProductItem  itemView={productView}/>
            <ProductItem  itemView={productView}/>
            <ProductItem  itemView={productView}/>
            <ProductItem   itemView={productView}/>
            <ProductItem   itemView={productView}/>
           

          </div>
            
            <div className="d-flex align-items-center justify-content-center mt-5">
            <Pagination count={10} color="primary" />
            </div>
            </div>

                 
                </div>
            </div>
         </section>

        </>
    )

}

export default Listing;