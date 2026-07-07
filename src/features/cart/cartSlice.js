import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../utils/api";
import { showToastMessage } from "../common/uiSlice";

const initialState = {
  loading: false,
  error: "",
  cartList: [],
  selectedItem: {},
  cartItemCount: 0,
  totalPrice: 0,
};

// Async thunk actions
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ id, size }, { rejectWithValue, dispatch }) => {
    try{
      const response = await api.post("/cart",{productId:id,size,qty:1})
      if(response.status !==200)throw new Error(response.error)
        dispatch(showToastMessage({message:"카트에 아이템이 추가 됐습니다.",status:"success"}))
      return response.data.cartItemQty //TODO 백엔드 만들고 나서 추가로 
    }catch(error){
       dispatch(showToastMessage({message:"카트에 아이템 추가 실패",status:"error"}))
       return rejectWithValue(error.error)
    }
  }
);

export const getCartList = createAsyncThunk(
  "cart/getCartList",
  async (_, { rejectWithValue, dispatch }) => {
    try{
      const response = await api.get("/cart")
      if(response.status!==200)throw new Error(response.error)

        return response.data
    }catch(error){
      return rejectWithValue(error.error)
    }
  }
);

export const deleteCartItem = createAsyncThunk(
  "cart/deleteCartItem",
  async (id, { rejectWithValue, dispatch }) => {
    try{
      const response = await api.delete(`/cart/${id}`)
      if(response.status!==200)throw new Error(response.error)
        dispatch(getCartList());
        return response.data
    }catch(error){
  return rejectWithValue(error.error)
    }
  }
);

export const updateQty = createAsyncThunk(
  "cart/updateQty",
  async ({ id, value }, { rejectWithValue,dispatch }) => {
    try{
      const response = await api.put(`/cart/${id}`, { qty: Number(value) })
      if(response.status!==200)throw new Error(response.error)
        dispatch(getCartList());
        return response.data
    }catch(error){
      return rejectWithValue(error.error)
    }
  }
  
);

export const getCartQty = createAsyncThunk(
  "cart/getCartQty",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const response = await api.get("/cart/qty");

      if (response.status !== 200) throw new Error(response.error);

      return response.data.cartItemQty;
    } catch (error) {
      return rejectWithValue(error.error);
    }
  }
  
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    initialCart: (state) => {
      state.cartItemCount = 0;
    },
    // You can still add reducers here for non-async actions if necessary
  },
  extraReducers: (builder) => {
    builder
    .addCase(addToCart.pending,(state,action)=>{
      state.loading=true
    })
    .addCase(addToCart.fulfilled,(state,action)=>{
      state.loading=false
      state.error=""
      //무슨데이터 받을지 TODO
      state.cartItemCount = action.payload
    })
    .addCase(addToCart.rejected,(state,action)=>{
      state.loading = false
      state.error = action.payload
    })
    .addCase(getCartList.pending,(state,action)=>{
      state.loading=true
    })
    .addCase(getCartList.fulfilled,(state,action)=>{
       state.loading=false
      state.error=""
      state.cartList = action.payload.data;
     state.cartItemCount = action.payload.cartItemQty;
      state.totalPrice = action.payload.totalPrice;
    })
    .addCase(getCartList.rejected,(state,action)=>{
      state.loading = false
      state.error = action.payload
    })
    .addCase(getCartQty.fulfilled, (state, action) => {
  state.cartItemCount = action.payload;
})
  },
});

export default cartSlice.reducer;
export const { initialCart } = cartSlice.actions;
