import Button from '@mui/material/Button';
import { FaAngleDown } from "react-icons/fa6";
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import { IoSearch } from "react-icons/io5";
import { MdClose } from "react-icons/md";
import { useContext, useEffect, useState } from 'react';
import Slide from '@mui/material/Slide';
import React from 'react';
import { MyContext } from '../../App';

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction='up' ref={ref} {...props} />;
});

const CountryDropdown = () => {
    const [isOpenModal, setIsOpenModal] = useState(false);
    const [selectedTab, setSelectedTab] = useState(null);

    const [countryList, setCountryList] = useState([]);
    const[selectedCountry,setselectedCountry]=useState('');
    const [filteredCountryList, setFilteredCountryList] = useState([]);

    const context = useContext(MyContext);

    const selectCountry = (index,country) => {
        setSelectedTab(index);
        setIsOpenModal(false);
        context.setselectedCountry(country)
    };

    useEffect(() => {
        if (context?.countryList) {
            setCountryList(context.countryList);
            setFilteredCountryList(context.countryList); // Initialize filtered list
        }
    }, [context]);

    const filterList = (e) => {
        const keyword = e.target.value.toLowerCase();
        let list;

        if (keyword !== "") {
            list = countryList.filter((item) => 
                item?.country?.toLowerCase().includes(keyword)
            );
        } else {
            list = context.countryList;
        }

        setFilteredCountryList(list); // Update the filtered list
    };

    return (
        <>
            <Button className='countryDrop' onClick={() => setIsOpenModal(true)}>
                <div className='info d-flex flex-column'>
                    <span className='label'>Your Location</span>
                    <span className='name'>{context.selectedCountry!=="" ?context.selectedCountry.length>10 ? context.selectedCountry?.substr(0,10)+'...':context.selectedCountry:'Select Location' }</span>
                </div>
                <span className='ml-auto'>
                    <FaAngleDown />
                </span>
            </Button>

            <Dialog 
                open={isOpenModal}  
                onClose={() => setIsOpenModal(false)} 
                className='locationModal' 
                TransitionComponent={Transition}
            >
                <h4 className='mb-0'>Choose your Delivery Location</h4>
                <p>Enter your address and we will specify the offer for your area.</p>
                <Button className='close_' onClick={() => setIsOpenModal(false)}>
                    <MdClose />
                </Button>
                <div className='headersearch w-100'>
                    <input 
                        type='text' 
                        placeholder='Search your area...' 
                        onChange={filterList} 
                    />
                    <Button><IoSearch /></Button>
                </div>

                <ul className='countryList mt-3'>
                    {filteredCountryList?.length !== 0 ? (
                        filteredCountryList.map((item, index) => (
                            <li key={index}>
                                <Button 
                                    onClick={() => selectCountry(index,item.country)}
                                    className={`${selectedTab === index ? 'active' : ''}`}
                                >
                                    {item.country}
                                </Button>
                            </li>
                        ))
                    ) : (
                        <li>No results found</li>
                    )}
                </ul>
            </Dialog>
        </>
    );
};

export default CountryDropdown;
