import React from 'react';
import { MdFastfood, MdSoupKitchen, MdBreakfastDining, MdOutlineLunchDining, MdLunchDining, MdSetMeal } from 'react-icons/md';
import { FaHamburger } from 'react-icons/fa'; // FontAwesome works fine

const categories = [
  { id: 1, name: "All", image: <MdFastfood className='w-[60px] h-[60px] text-green-600' /> },
  { id: 2, name: "breakfast", image: <MdBreakfastDining className='w-[60px] h-[60px] text-green-600' /> },
  { id: 3, name: "soups", image: <MdSoupKitchen className='w-[60px] h-[60px] text-green-600' /> },
  { id: 4, name: "pasta", image: <MdLunchDining className='w-[60px] h-[60px] text-green-600' /> },
  { id: 5, name: "main_course", image: <MdSetMeal className='w-[60px] h-[60px] text-green-600' /> },
  { id: 6, name: "burger", image: <FaHamburger className='w-[60px] h-[60px] text-green-600' /> }
];

const Category = ({ onFilter }) => {
  return (
    <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
      {
        categories.map((item) => (
          <div
            key={item.id}
            className='w-[140px] h-[150px] bg-white flex flex-col items-center gap-5 p-5 justify-center text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200'
            onClick={() => onFilter(item.name)}
          >
            {item.image}
            {item.name}
          </div>
        ))
      }
    </div>
  );
};

export default Category;
