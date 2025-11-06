import React, { useContext, } from 'react'
import Navbar from '../components/Navbar'
import Category from '../components/Category'
import Card from '../components/Card'
import { food_items } from "../assets/food";
import { dataContext } from '../context/UserContext';
import { RxCross2 } from "react-icons/rx";
import Cart from '../components/Cart';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';


const Home = () => {
  const { filterItem, setFilterItem, input, showCart, setShowCart } = useContext(dataContext)
  function filter(category) {
    if (category === "All") {
      setFilterItem(food_items)
    } else {
      let newList = food_items.filter((item) => item.food_category === category)
      setFilterItem(newList)
    }
  }
  const items = useSelector(state => state.cartStore)
  let subtotal = items.reduce((total, item) => total + item.qty * item.price, 0)
  let deliveryFee = 20;
  let taxes = subtotal * 0.5 / 100;
  let Total = Math.floor(subtotal + deliveryFee + taxes)


  return (
    <div className="bg-slate-200 min-h-screen">
      <Navbar />
      {!input ? <Category onFilter={filter} /> : null}
      <div className='w-full flex flex-wrap justify-center items-center gap-5 px-5 pt-[32px] pb-8 '>
        {filterItem.length>1?filterItem.map((item) => (
          <Card
            key={item.id}
            name={item.food_name}
            image={item.food_image}
            price={item.price}
            id={item.id}
            type={item.food_type}
          />
        )):<div className='text-green-400 text-center font-semibold text-2xl'>No Dish Found</div>}
        
      </div>

      {/* Cart section  */}

      <div className={` w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all overflow-auto duration-500 ${showCart ? "translate-x-0" : "translate-x-full"}`}>
        <header className='w-[100%] flex justify-between items-center'>
          <span className='text-green-400 text-[18px] font-semibold' >Order items</span>
          <RxCross2 onClick={() => { setShowCart(false) }} className=' w-[30px] h-[30px] text-green-400 text-[18px] font-semibold cursor-pointer hover:text-gray-600' />
        </header>

        {items.length>0?<>
        <div className='w-full mt-9 flex flex-col gap-8 '>
          {items.map((item) => (
            <Cart name={item.name} price={item.price} image={item.image} qty={item.qty} id={item.id} />
          ))}
        </div>
        <div className='w-full border-t-2 border-gray-400 mt-7 flex flex-col items-center gap-2 p-8'>
          <div className='w-full flex justify-between items-center'>
            <span className=' text-gray-400 font-semibold text-lg'>Subtotal</span>
            <span className=' text-green-400 font-semibold text-lg'>Rs {subtotal}</span>
          </div>

          <div className='w-full flex justify-between items-center'>
            <span className=' text-gray-400 font-semibold text-lg'>Delivery Fee</span>
            <span className=' text-green-400 font-semibold text-lg'>Rs {deliveryFee}</span>
          </div>

          <div className='w-full flex justify-between items-center'>
            <span className=' text-gray-400 font-semibold text-lg'>Taxes</span>
            <span className=' text-green-400 font-semibold text-lg'>Rs {taxes}</span>
          </div>
        </div>
        <div className='w-full border-t-2 border-gray-400 mt-7 p-8 '>
          <div className='w-full flex justify-between items-center'>
            <span className=' text-gray-400 font-semibold text-lg'>Grand Total</span>
            <span className=' text-green-400 font-semibold text-lg'>Rs {Total}</span>
          </div>
          <button className='w-full p-3 mt-3 rounded-lg bg-green-500  text-white hover:bg-green-200'onClick={()=>{toast.success("Order placed succesfully")}}>Place Order</button>

         

        </div>
         </>:<div className='text-green-400 text-2xl font-semibold pt-5 text-center'>Empty Cart</div>}
        


      </div>
    </div>
  )
}

export default Home
