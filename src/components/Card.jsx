import React from 'react'
//import image2 from "../assets/image2.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';
const Card = ({ name, image, id, price, type }) => {
  const dispatch=useDispatch();
  return (
    
    <div className='p-4 w-[300px] h-[400px] bg-white rounded-lg flex flex-col gap-[3px]'>
      
      <div className='w-[100%] h-[60%] overflow-hidden rounded-lg '>
        <img src={image} alt="" className='object-cover' />
      </div>

      <div className='text-2xl font-semibold'>
        {name}
      </div>

      <div className='w-full flex justify-between items-center'>
        <div className='text-lg font-bold text-green-500'>{price}</div>
        <div className='flex justify-center items-center gap-2 text-green-500 text-lg text-semibold'>
          {type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />} <span>{type}</span></div>
      </div>

      <button className='w-full p-3 rounded-lg bg-green-500  text-white hover:bg-green-200' onClick={()=>{dispatch(AddItem({id:id,name:name,price:price,image:image,qty:1}));toast.success("Item Added")}}>Add to Cart</button>
    </div>
  )
}

export default Card
