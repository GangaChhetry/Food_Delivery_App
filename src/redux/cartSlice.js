import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {
        AddItem: (state, action) => {
            // Check if the item already exists in the cart
            const existingItem = state.find(item => item.id === action.payload.id);
            if (existingItem) {
                // If it exists, update the quantity
                return state.map((item) =>
                    item.id === action.payload.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                )
            } else {
                state.push(action.payload);

            }


        },
        RemoveItem: (state, action) => {
            return state.filter(item => item.id !== action.payload);
        },
        IncrementQty: (state, action) => {
            return state.map((item) =>
                item.id === action.payload
                    ? { ...item, qty: item.qty + 1 }
                    : item
            )
        },
        DecrementQty: (state, action) => {
            return state.map((item) =>
                item.id === action.payload
                    ? { ...item, qty: item.qty - 1 }
                    : item
            )
        },
    }
})
export const { AddItem, RemoveItem ,IncrementQty,DecrementQty} = cartSlice.actions;
export default cartSlice.reducer;