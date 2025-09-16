import { IoShirtOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import { CiDiscount1 } from "react-icons/ci";
import { IoPricetagsOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { FaFacebook } from "react-icons/fa6";
import { AiFillTwitterCircle } from "react-icons/ai";
import { AiFillInstagram } from "react-icons/ai";
const Footer=()=>{
  return(
     <footer>
      <div className="container">
          <div className="topInfo row">
            <div className="col d-flex align-item-center">
             <span><IoShirtOutline/></span>
             <span className="ml-2">Everyday Trending products</span>
            </div>

            <div className="col d-flex align-item-center">
             <span><CiDeliveryTruck/></span>
             <span className="ml-2"> Free delivery for order over $70 </span>
            </div>

            <div className="col d-flex align-item-center">
             <span><CiDiscount1/></span>
             <span className="ml-2">Daily Mega Discounts</span>
            </div>

            <div className="col d-flex align-item-center">
             <span><IoPricetagsOutline/></span>
             <span className="ml-2">Best price on the market</span>
            </div>
          </div>
  
      <div className="row mt-5 linkswrap">
        <div className="col">
            <h5>FRUIT & VEGETABLES</h5>
             <ul>
                <li><Link to ="#">Fresh Vegetables</Link></li>
                <li><Link to ="#">Herbs & Seasonings</Link></li>
                <li><Link to ="#">FRUIT & VEGETABLES</Link></li>
                <li><Link to ="#">Fresh Fruits</Link></li>
                <li><Link to ="#">Cuts & Sprouts</Link></li>
                <li><Link to ="#">Exotic Fruits & Veggies</Link></li>
                <li><Link to ="#">Packaged Produce</Link></li>
                <li><Link to ="#">Party Trays</Link></li>
             </ul>
        </div>

        <div className="col">
            <h5>BREAKFAST & DAIRY</h5>
             <ul>
                <li><Link to ="#">Milk & Flavoured Milk</Link></li>
                <li><Link to ="#">Butter and Margarine</Link></li>
                <li><Link to ="#">Cheese</Link></li>
                <li><Link to ="#">Eggs Substitutes</Link></li>
                <li><Link to ="#">Honey</Link></li>
                <li><Link to ="#">Marmalades</Link></li>
                <li><Link to ="#">Sour Cream and Dips</Link></li>
                <li><Link to ="#">Yogurt</Link></li>
             </ul>
        </div>

        <div className="col">
            <h5>FASHION</h5>
             <ul>
                <li><Link to ="#">Clothing</Link></li>
                <li><Link to ="#">Footwear</Link></li>
                <li><Link to ="#">Bags</Link></li>
                <li><Link to ="#">Beauty</Link></li>
                <li><Link to ="#">Women</Link></li>
                <li><Link to ="#">Men</Link></li>
                <li><Link to ="#">Kids</Link></li>
                <li><Link to ="#">Toys</Link></li>
             </ul>
        </div>

        <div className="col">
            <h5>ELECTRONICS</h5>
             <ul>
                <li><Link to ="#">Laptop</Link></li>
                <li><Link to ="#">Headphones</Link></li>
                <li><Link to ="#">Iphone</Link></li>
                <li><Link to ="#">Macebook</Link></li>
                <li><Link to ="#">Ipad</Link></li>
                <li><Link to ="#">Oppo</Link></li>
                <li><Link to ="#">HP</Link></li>
                <li><Link to ="#">Vivo</Link></li>
             </ul>
        </div>

        <div className="col">
            <h5>BAKERY</h5>
             <ul>
                <li><Link to ="#">Birthday cake</Link></li>
                <li><Link to ="#">Cup cake</Link></li>
                <li><Link to ="#">Cookies</Link></li>
                <li><Link to ="#">Pastry</Link></li>
                <li><Link to ="#">Donuts</Link></li>
                <li><Link to ="#">Slice cake</Link></li>
                <li><Link to ="#">Chocalate cake</Link></li>
                <li><Link to ="#">Cheese Cake</Link></li>
             </ul>
        </div>
      </div>
   <div className="copyright mt-3 pt-3 pb-3 d-flex">
     <p className="mb-0">Copyright 2025. All rights reserved</p>
     <ul className="list list-inline ml-auto mb-0">
       <li className="list-inline-item">
        <Link to="#"><FaFacebook/></Link>
       </li>

       <li className="list-inline-item">
        <Link to="#"><AiFillTwitterCircle/></Link>
       </li>

       <li className="list-inline-item">
        <Link to="#"><AiFillInstagram/></Link>
       </li>
     </ul>
   </div>
      </div>
     </footer>
  )
}

export default Footer;