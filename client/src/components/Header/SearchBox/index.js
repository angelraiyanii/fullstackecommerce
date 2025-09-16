import Button from '@mui/material/Button';
import { IoSearch, IoSearchSharp } from "react-icons/io5";


const SearchBox=()=>{
  return(
    <div className='headersearch ml-3 mr-3'>
                            <input type='text' placeholder='Search for products...'/>
                            <Button><IoSearch/></Button>
                            </div>  
  )
}

export default SearchBox;