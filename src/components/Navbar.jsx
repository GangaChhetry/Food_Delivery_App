import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { dataContext } from '../context/UserContext';
import { food_items } from '../assets/food';
import { useSelector } from 'react-redux';


const Navbar = () => {
  const { input, setInput, setFilterItem, showCart, setShowCart } = useContext(dataContext);
  useEffect(() => {
    let newlist = food_items.filter((item) => item.food_name.toLowerCase().includes(input) || item.food_name.includes(input))
    setFilterItem(newlist)
  }, [input])

    const  items=useSelector(state=>state.cartStore)

  return (

    <div className='w-full h-[100px] flex justify-between items-center px-8'>

      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl'>
        <MdFastfood className='w-[30px] h-[30px] text-green-500' />
      </div>

      <form onSubmit={(e) => e.preventDefault()} className=" w-[40%] md:w-[70%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-xl">
        <FaSearch className='text-green-500 w-[20px] h-[20px]' />
        <input type="text" className='  w-[100%] outline-none text-[12px] md:text-[18px]' name="search" placeholder='Search items.'
          onChange={(e) => setInput(e.target.value)} value={input} />
      </form>

      <div onClick={() => { setShowCart(true) }} className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative'>
        <span className='absolute top-0 right-2 text-green-500 font-black text-[18px]'>{items.length}</span>
        <FaShoppingCart className='w-[30px] h-[30px] cursor-pointer text-green-500' />
      </div>




    </div>
  )
}

export default Navbar
