import React from 'react'

import { MdDelete } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

const Cart = ({name,price,image,qty,id}) => {
    const dispatch=useDispatch()
    return (
        <div className='w-full h-[120px] p-2 shadow-lg flex justify-between '>
            <div className='w-[60%] h-full flex gap-5'>
                <div className='w-[60%] h-full overflow-hidden rounded-lg'>
                    <img src={image} alt="" className='object-cover' />
                </div>
                <div className='w-[40%] h-full flex flex-col gap-3'>
                    <div className='text-lg text-gray-600 font-semibold'>{name} </div>
                    <div className='w-[110px] h-[50px] bg-slate-200 flex rounded-lg  shadow-lg overflow-hidden font-semibold border-2 border-green-400'>
                        <button className=' cursor-pointer hover:bg-gray-300 w-[30%] h-full bg-white flex justify-center text-green-600 items-center'onClick={()=>{qty>1?dispatch(DecrementQty(id)):1}}>-</button>
                        <span className='w-[40%] h-full   bg-slate-200 text-green-600 flex justify-center items-center'>{qty}</span>
                        <button className='cursor-pointer hover:bg-gray-300 w-[30%] h-full bg-white flex justify-center  text-green-600 items-center'onClick={()=>dispatch(IncrementQty(id))}>+</button>

                    </div>
                </div>
            </div>

            <div className='flex  flex-col justify-start items-end gap-6'>
                <span className='text-xl  text-green-600 font-semibold'>{price} /-</span>
                <MdDelete className='w-[30px] h-[30px] text-red-400 cursor-pointer' onClick={()=>{dispatch(RemoveItem(id));toast.error("Item deleted")}} />
            </div>


        </div>
    )
}

export default Cart
