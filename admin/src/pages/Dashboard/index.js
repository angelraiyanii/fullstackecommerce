import React, { useContext, useEffect, useState } from 'react';
import DashboardBox from './components/dashboardBox';
import { FaUserCircle } from "react-icons/fa";
import { MdShoppingCart, MdShoppingBag } from "react-icons/md";
import { GiStarsStack } from "react-icons/gi";
import { IoIosTimer } from "react-icons/io";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Button from '@mui/material/Button';
import { Chart } from 'react-google-charts';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Link } from 'react-router-dom';
import { FaEye, FaPencilAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { MyContext } from '../../App';

const Dashboard = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [showBy, setShowBy] = useState('');
    const [categoryBy, setCategoryBy] = useState('');
    const [salesData, setSalesData] = useState([]);
    const [products, setProducts] = useState([]);

    const open = Boolean(anchorEl);
    const context = useContext(MyContext);

    useEffect(() => {
        context.setIsHideSidebarAndHeader(false);
        window.scrollTo(0, 0);

        
        // Fetch best-selling products
        fetch('http://localhost:5000/api/products')
            .then(res => res.json())
            .then(data => setProducts(data));

    }, []);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <>
            <div className="right-content w-100">
                <div className="row dashboardBoxWrapperRow">
                    <div className="col-md-8">
                        <div className="dashboardBoxWrapper d-flex">
                            <DashboardBox color={["#1da256", "#48d483"]} icon={<FaUserCircle />} grow={true} />
                            <DashboardBox color={["#c012e2", "#eb64fe"]} icon={<MdShoppingCart />} />
                            <DashboardBox color={["#2c78e5", "#60aff5"]} icon={<MdShoppingBag />} />
                            <DashboardBox color={["#e1950e", "#f3cd29"]} icon={<GiStarsStack />} />
                        </div>
                    </div>

                    <div className="col-md-4 ps-0">
                        <div className="box graphBox">
                            <div className="d-flex justify-content-between align-items-center">
                                <h4 className="mb-0 text-white">Total Sales</h4>
                                <Button className='toggleIcon' onClick={handleClick}>
                                    <MoreVertIcon />
                                </Button>
                            </div>

                            <h3 className='text-white font-weight-bold'>$3,787,681.00</h3>
                            <p>$3,578.90 in last month</p>

                            <Chart 
                                chartType='PieChart'
                                width='100%'
                                height='170px'
                                data={salesData}
                                options={{
                                    backgroundColor: 'transparent',
                                    chartArea: { width: '100%', height: '100%' }
                                }}
                            />

                            <Menu
                                id="long-menu"
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleClose}
                                PaperProps={{ style: { maxHeight: 48 * 4.5, width: '20ch' } }}
                            >
                                <MenuItem onClick={handleClose}><IoIosTimer />&nbsp; Last Day</MenuItem>
                                <MenuItem onClick={handleClose}><IoIosTimer />&nbsp; Last Week</MenuItem>
                                <MenuItem onClick={handleClose}><IoIosTimer />&nbsp; Last Month</MenuItem>
                                <MenuItem onClick={handleClose}><IoIosTimer />&nbsp; Last Year</MenuItem>
                            </Menu>
                        </div>
                    </div>
                </div>

                <div className='card shadow border-0 p-3 mt-4'>
                    <h3 className='hd'>Best Selling Products</h3>

                    <div className='row cardFilters mt-3'>
                        <div className='col-md-3'>
                            <h4>SHOW BY</h4>
                            <FormControl size="small" className='w-100'>
                                <Select
                                    value={showBy}
                                    onChange={(e) => setShowBy(e.target.value)}
                                    displayEmpty
                                    className='w-100'
                                >
                                    <MenuItem value=""><em>None</em></MenuItem>
                                    <MenuItem value={10}>Ten</MenuItem>
                                    <MenuItem value={20}>Twenty</MenuItem>
                                    <MenuItem value={30}>Thirty</MenuItem>
                                </Select>
                            </FormControl>
                        </div>
                        <div className='col-md-3'>
                            <h4>CATEGORY BY</h4>
                            <FormControl size="small" className='w-100'>
                                <Select
                                    value={categoryBy}
                                    onChange={(e) => setCategoryBy(e.target.value)}
                                    displayEmpty
                                    className='w-100'
                                >
                                    <MenuItem value=""><em>None</em></MenuItem>
                                    <MenuItem value="food">Food</MenuItem>
                                    <MenuItem value="electronics">Electronics</MenuItem>
                                    <MenuItem value="fashion">Fashion</MenuItem>
                                </Select>
                            </FormControl>
                        </div>
                    </div>

                    <div className='table-responsive mt-3'>
                        <table className='table table-bordered v-align'>
                            <thead className='thead-dark'>
                                <tr>
                                    <th>UID</th>
                                    <th>PRODUCT</th>
                                    <th>CATEGORY</th>
                                    <th>BRAND</th>
                                    <th>PRICE</th>
                                    <th>STOCK</th>
                                    <th>RATING</th>
                                    <th>ORDER</th>
                                    <th>SALES</th>
                                    <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product, index) => (
                                    <tr key={index}>
                                        <td>#{product.id}</td>
                                        <td>
                                            <div className='d-flex align-items-center productBox'>
                                                <div className='imgWrapper'>
                                                <img src={`http://localhost:5000${product.image}`} className='w-100' alt={product.name} />
                                                </div>
                                                <div className='info'>
                                                    <h6>{product.name}</h6>
                                                    <p>{product.description}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{product.category}</td>
                                        <td>{product.brand}</td>
                                        <td><del className='old'>${product.oldPrice}</del> <span className='new text-danger'>${product.price}</span></td>
                                        <td>{product.stock}</td>
                                        <td>{product.rating} ({product.reviews})</td>
                                        <td>{product.orders}</td>
                                        <td>${product.sales}</td>
                                        <td>
                                            <Link to={`/product/${product.id}`}><Button><FaEye /></Button></Link>
                                            <Button><FaPencilAlt /></Button>
                                            <Button><MdDelete /></Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;
