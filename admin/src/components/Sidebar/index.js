import Button from '@mui/material/Button';
import { MdDashboard, MdOutlineShoppingCart } from "react-icons/md";
import { FaAngleRight } from "react-icons/fa";
import { AiFillAppstore } from "react-icons/ai"; 
import { LuMessageSquareText } from "react-icons/lu";
import { IoIosNotifications } from "react-icons/io";
import { IoSettings, IoMdLogOut } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { MyContext } from '../../App';

const Sidebar = () => {
  const [activeTab, setActiveTab] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const context = useContext(MyContext);
  
  const handleToggleSubmenu = (index) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
  };

  return (
    <div className="sidebar">
      <ul>
        {/* Dashboard */}
        <li>
          {/* <Link to="/">
            <Button className={`${activeTab === 0 ? "active" : ""}`} onClick={() => setActiveTab(0)}>
              <span className="icon"><MdDashboard /></span> Dashboard
              <span className="arrow"><FaAngleRight /></span>
            </Button>
          </Link> */}
          <div className={`submenuWrapper ${openSubmenu === 1 ? "collapse" : "collapsed"}`}>
            <ul className="submenu">
              <li><Link to="/">Dashboard</Link></li>
            </ul>
          </div>
        </li>

        {/* Products */}
        <li>
          {/* <Button className={`${activeTab === 1 ? "active" : ""}`} onClick={() => handleToggleSubmenu(1)}>
            <span className="icon"><AiFillAppstore /></span> Products
            <span className="arrow"><FaAngleRight /></span>
          </Button> */}
          <div className={`submenuWrapper ${openSubmenu === 1 ? "collapse" : "collapsed"}`}>
            <ul className="submenu">
              <li><Link to="/Products">Product List</Link></li>
            </ul>
          </div>
        </li>

        {/* Category */}
        <li>
          {/* <Button className={`${activeTab === 2 ? "active" : ""}`} onClick={() => handleToggleSubmenu(2)}>
            <span className="icon"><AiFillAppstore /></span> Category
            <span className="arrow"><FaAngleRight /></span>
          </Button> */}
          <div className={`submenuWrapper ${openSubmenu === 2 ? "collapse" : "collapsed"}`}>
            <ul className="submenu">
              <li><Link to="/category">Category List</Link></li>
            </ul>
          </div>
        </li>

        {/* Orders */}
        <li>
          {/* <Button className={`${activeTab === 3 ? "active" : ""}`} onClick={() => handleToggleSubmenu(3)}>
            <span className="icon"><MdOutlineShoppingCart /></span> Orders
            <span className="arrow"><FaAngleRight /></span>
          </Button> */}
          <div className={`submenuWrapper ${openSubmenu === 3 ? "collapse" : "collapsed"}`}>
            <ul className="submenu">
              <li><Link to="/orders">Order List</Link></li>
            </ul>
          </div>
        </li>

        {/* Users */}
        <li>
          {/* <Button className={`${activeTab === 4 ? "active" : ""}`} onClick={() => handleToggleSubmenu(4)}>
            <span className="icon"><IoSettings /></span> Users
            <span className="arrow"><FaAngleRight /></span>
          </Button> */}
          <div className={`submenuWrapper ${openSubmenu === 4 ? "collapse" : "collapsed"}`}>
            <ul className="submenu">
              <li><Link to="/users">User List</Link></li>
            </ul>
          </div>
        </li>

        {/* Contact */}
        <li>
          {/* <Button className={`${activeTab === 5 ? "active" : ""}`} onClick={() => handleToggleSubmenu(5)}>
            <span className="icon"><LuMessageSquareText /></span> Contact
            <span className="arrow"><FaAngleRight /></span>
          </Button> */}
          <div className={`submenuWrapper ${openSubmenu === 5 ? "collapse" : "collapsed"}`}>
            <ul className="submenu">
              <li><Link to="/contacts">Contact List</Link></li>
            </ul>
          </div>
        </li>

        {/* Banner */}
        <li>
          {/* <Button className={`${activeTab === 6 ? "active" : ""}`} onClick={() => handleToggleSubmenu(6)}>
            <span className="icon"><IoIosNotifications /></span> Banner
            <span className="arrow"><FaAngleRight /></span>
          </Button> */}
          <div className={`submenuWrapper ${openSubmenu === 6 ? "collapse" : "collapsed"}`}>
            <ul className="submenu">
              <li><Link to="/bannerList">Banner List</Link></li>
            </ul>
          </div>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;
