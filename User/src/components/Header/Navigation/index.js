
import Button from '@mui/material/Button';

import houseIcon from '../../../assets/images/house.png';

import GroceryIcon from '../../../assets/images/grocery-cart.png';

import FruitIcon from '../../../assets/images/basket.png';

import vegetableIcon from '../../../assets/images/shopping-bag.png';

import HerbsIcon from '../../../assets/images/mortar.png';

import RiceIcon from '../../../assets/images/rice.png';

import SpicesIcon from '../../../assets/images/spices(1).png';

import SoucesIcon from '../../../assets/images/sauces.png';

import BeveragesIcon  from '../../../assets/images/drink.png';

import JuicesIcon from '../../../assets/images/juices.png';

import TeaIcon from '../../../assets/images/tea-cup.png';

import SoftIcon from '../../../assets/images/drink(1).png';


import BakeryIcon from  '../../../assets/images/breads.png';

import ContactIcon from  '../../../assets/images/contact-us.png';

import CakeIcon from '../../../assets/images/cake.png';

import PastryIcon from '../../../assets/images/pastry.png';


import DonutIcon from '../../../assets/images/donut.png';

import FrozenIcon from '../../../assets/images/frozen-goods(1).png';

import IceCreamIcon from '../../../assets/images/ice-cream.png';

import FrozenVeggiesIcon from '../../../assets/images/frozen-goods.png';


import { IoMdMenu } from "react-icons/io";

import { FaAngleDown } from "react-icons/fa6";

import { Link } from 'react-router-dom';

import { useState } from 'react';


const Navigation =()=>
{

   const [isopenSidebarVal, setisopenSidebarVal] = useState(false);

    return(
    <nav>
    <div className='container'>
        <div className='row'>
              <div className='col-sm-2 navPart1'>
                    <div className='catWrapper'>
                    <Button className='allCatTab align-items-center' onClick={() => setisopenSidebarVal(!isopenSidebarVal)}>
                        <span className='icon1 mr-2'><IoMdMenu/></span>
                        <span class="text">ALL CATEGORIES</span>
                        <span className='icon2 ml-2'><FaAngleDown/></span>
                    </Button>

                    <div className={`sidebarNav ${isopenSidebarVal ? 'open' : ''}`}>
                    <ul>

<li>

    <Link to="/">

        <img src={GroceryIcon} alt="Grocery Icon" style={{ width: '30px', height: '30px' }} />

        <Button>Grocery</Button>

    </Link>

    <div className="submenu">

        <Link to="/"><img src={FruitIcon} alt="FruitIcon" style={{ width: '30px', height: '30px' }} />Fresh Fruits</Link>

        <Link to="/"><img src={vegetableIcon} alt="vegetableIcon" style={{ width: '30px', height: '30px' }} />Fresh Vegetables</Link>

        <Link to="/"><img src={HerbsIcon} alt="Herbs Icon" style={{ width: '30px', height: '30px' }} />Herbs</Link>

        <Link to="/"><img src={RiceIcon} alt="RiceIcon" style={{ width: '30px', height: '30px' }} />Rice & Grains</Link>

        <Link to="/"><img src={SpicesIcon} alt="Spices Icon" style={{ width: '30px', height: '30px' }} />Spices & Masalas</Link>

        <Link to="/"><img src={SoucesIcon} alt="SoucesIcon" style={{ width: '30px', height: '30px' }} />Sauces</Link>

    </div>

</li>

<li>

    <Link to="/">

        <img src={BeveragesIcon} alt="BeveragesIcon" style={{ width: '30px', height: '30px' }} />

        <Button>Beverages</Button>

    </Link>

    <div className="submenu">

        <Link to="/"><img src={JuicesIcon} alt="Juices Icon" style={{ width: '30px', height: '30px' }} />Juices</Link>

        <Link to="/"><img src={TeaIcon} alt="Tea Icon" style={{ width: '30px', height: '30px' }} />Tea & Coffee</Link>

        <Link to="/"><img src={SoftIcon} alt="Soft Icon" style={{ width: '30px', height: '30px' }} />Soft Drinks</Link>


    </div>

</li>

<li>

<Link to="/">

        <img src={BakeryIcon} alt="Bakery Icon" style={{ width: '30px', height: '30px' }} />

        <Button>Bakery</Button>
    </Link>

    <div className="submenu">

        <Link to="/"><img src={CakeIcon} alt="Cake Icon" style={{ width: '30px', height: '30px' }} />Cakes</Link>

        <Link to="/"><img src={PastryIcon} alt="Pastry Icon" style={{ width: '30px', height: '30px' }} />Pastries</Link>


        <Link to="/"><img src={DonutIcon} alt="Donut Icon" style={{ width: '30px', height: '30px' }} />Donuts</Link>

    </div>

</li>



<li>

    <Link to="/">

        <img src={FrozenIcon} alt="FrozenIcon" style={{ width: '30px', height: '30px' }} />

        <Button>Frozen Foods</Button>

    </Link>

    <div className="submenu">

        <Link to="/"><img src={IceCreamIcon} alt="IceCream Icon" style={{ width: '30px', height: '30px' }} />Ice Cream</Link>

        <Link to="/"><img src={FrozenVeggiesIcon} alt="FrozenVeggies Icon" style={{ width: '30px', height: '30px' }} />Frozen Veggies</Link>




    </div>

</li>

</ul>
                    </div>

                   
                    </div>
          </div>

            <div className='col-sm-10 navPart2 d-flex align-items-center'>
                <ul className='list list-inline ml-auto'>
                <li className="list-inline-item">
                <Link to="/"><img  src={houseIcon}  alt="Home Icon" style={{ width: '30px', height: '30px' }}  /> Home</Link>



  
      
   
</li>

                    <li className='list-inline-item'>
                       <Link to="/"><img  src={GroceryIcon}  alt="GroceryIcon " style={{ width: '30px', height: '30px' }}  />Grocery </Link> 
                       <div className='submenu shadow'>
                       <Link to="/"><img  src={FruitIcon}  alt="FruitIcon" style={{ width: '30px', height: '30px' }}  /><Button>Fresh Fruits</Button></Link>
                        <Link to="/"><img  src={vegetableIcon}  alt="vegetableIcon" style={{ width: '30px', height: '30px' }}  /><Button>Fresh Vegetables</Button></Link>
                        <Link to="/"><img  src={HerbsIcon}  alt="HerbsIcon" style={{ width: '30px', height: '30px' }}  /><Button>Herbs & Seasonings</Button></Link>
                        <Link to="/"><img  src={RiceIcon}  alt="RiceIcon" style={{ width: '30px', height: '30px' }}  /><Button>Rice & Grains</Button></Link>
                        <Link to="/"><img  src={SpicesIcon}  alt="SpicesIcon" style={{ width: '30px', height: '30px' }}  /><Button>Spices & Masalas</Button></Link>
                        <Link to="/"><img  src={SoucesIcon}  alt="SoucesIcon" style={{ width: '30px', height: '30px' }}  /><Button>Sauces</Button></Link>

                       </div>
                    </li>
                    <li className='list-inline-item'>
                       <Link to="/"><img  src={BeveragesIcon}  alt="BeveragesIcon" style={{ width: '30px', height: '30px' }}  /> Beverages</Link>
                       <div className='submenu shadow'>
                       <Link to="/"><img  src={JuicesIcon}  alt="JuicesIcon" style={{ width: '30px', height: '30px' }}  /><Button>Juices</Button></Link>
                        <Link to="/"><img  src={TeaIcon}  alt="TeaIcon" style={{ width: '30px', height: '30px' }}  /><Button>Tea & Coffee</Button></Link>
                        <Link to="/"><img  src={SoftIcon}  alt="SoftIcon" style={{ width: '30px', height: '30px' }}  /><Button>Soft Drinks</Button></Link>

                       </div> 
                    </li>
                    <li className='list-inline-item'>
                       <Link to="/"><img  src={BakeryIcon}  alt="Bakery Icon" style={{ width: '30px', height: '30px' }}  />Bakery </Link>
                       <div className='submenu shadow'>
                       <Link to="/"><img  src={CakeIcon}  alt="Cake Icon" style={{ width: '30px', height: '30px' }}  /><Button>Cakes</Button></Link>
                        <Link to="/"><img  src={PastryIcon}  alt="Pastry Icon" style={{ width: '30px', height: '30px' }}  /><Button>Pastries</Button></Link>
                        <Link to="/"><Button><img  src={DonutIcon}  alt="Donut Icon" style={{ width: '30px', height: '30px' }}  />Donuts</Button></Link>
                       </div> 
                   </li>

                    <li className='list-inline-item'>
                       <Link to="/"><img  src={FrozenIcon}  alt="FrozenIcon" style={{ width: '30px', height: '30px' }}  /> Frozen Foods</Link>
                       <div className='submenu shadow'>
                       <Link to="/"><img  src={IceCreamIcon}  alt="IceCreamIcon" style={{ width: '30px', height: '30px' }}  /><Button>Ice Cream</Button></Link>
                        <Link to="/"><img  src={FrozenVeggiesIcon}  alt="FrozenVeggiesIcon" style={{ width: '30px', height: '30px' }}  /><Button>Frozen Veggies</Button></Link>

                       </div> 
                    </li>

                    <li className='list-inline-item'>
                       <Link to="/contact"><img  src={ContactIcon}  alt="Contact Icon" style={{ width: '30px', height: '30px' }}  /> Contact</Link> 
                    </li>


                   
                </ul>
            </div>
        </div>
    </div>
</nav>
    )
}

export default Navigation;