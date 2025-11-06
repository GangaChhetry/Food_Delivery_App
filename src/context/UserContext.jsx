import React, { createContext, useState } from 'react'
import { food_items } from '../assets/food';

export const dataContext = createContext()

const UserContext = ({ children }) => {
  let [input, setInput] = useState("")
  const [filterItem, setFilterItem] = useState(food_items)
  const [showCart, setShowCart] = useState(false)

  let data = {
    input,
    setInput,
    filterItem,
    setFilterItem,
    showCart,
    setShowCart
  }
  return (
    <div>
      <dataContext.Provider value={data}>
        {children}
      </dataContext.Provider>


    </div>
  )
}

export default UserContext
