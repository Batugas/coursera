import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [], // [{id, name, price, image, qty}]
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const item = action.payload
      const existing = state.items.find(i => i.id === item.id)
      if (existing) {
        existing.qty += 1
      } else {
        state.items.push({ ...item, qty: 1 })
      }
    },
    increment(state, action) {
      const id = action.payload
      const item = state.items.find(i => i.id === id)
      if (item) item.qty += 1
    },
    decrement(state, action) {
      const id = action.payload
      const item = state.items.find(i => i.id === id)
      if (item) {
        item.qty -= 1
        if (item.qty <= 0) {
          state.items = state.items.filter(i => i.id !== id)
        }
      }
    },
    removeItem(state, action) {
      const id = action.payload
      state.items = state.items.filter(i => i.id !== id)
    },
    clear(state) {
      state.items = []
    }
  }
})

export const { addItem, increment, decrement, removeItem, clear } = cartSlice.actions

export const selectItems = state => state.cart.items
export const selectCount = state => state.cart.items.reduce((sum, i) => sum + i.qty, 0)
export const selectTotal = state => state.cart.items.reduce((sum, i) => sum + i.qty * i.price, 0)

export default cartSlice.reducer
