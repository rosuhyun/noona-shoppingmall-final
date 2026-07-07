import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getCartQty } from "../cart/cartSlice";
import api from "../../utils/api";
import { showToastMessage } from "../common/uiSlice";

// Define initial state
const initialState = {
  orderList: [],
  orderNum: "",
  selectedOrder: {},
  error: "",
  loading: false,
  totalPageNum: 1,
};

// Async thunks
export const createOrder = createAsyncThunk(
  "order/createOrder",
  async (payload, { dispatch, rejectWithValue }) => {
    try{
      const response = await api.post("/order",payload)
        dispatch(getCartQty())
        return response.data.orderNum
    }catch(error){
      dispatch(showToastMessage({message:error.error, status:"error"}))
      return rejectWithValue(error.error)
    }
  }
);

export const getOrder = createAsyncThunk(
  "order/getOrder",
  async (_, { rejectWithValue, dispatch }) => {
    try{
      const response = await api.get("/order")
      console.log("ooo",response)
        return response.data
    }catch(error){
        return rejectWithValue(error.error)
    }
  }
);

export const getOrderList = createAsyncThunk(
  "order/getOrderList",
  async (query, { rejectWithValue, dispatch }) => {
    try{
      const response = await api.get("/order/admin",{
        params:{...query},
      })
      console.log("rrrrr",response)
        
        return response.data //data.data 는 정확하게 data만 넘겨준다. 그래서 data하나만 남김
    }catch(error){
      return rejectWithValue(error.error)
    }
  }
);

export const updateOrder = createAsyncThunk(
  "order/updateOrder",
  async ({ id, status }, { dispatch, rejectWithValue }) => {
    try{
      const response = await api.put(`/order/${id}`,{status})
        dispatch(showToastMessage({message:"상태 수정 완료",status:"success"}))
      dispatch(getOrderList({page:1}))
        return response.data.data
    }catch(error){
      return rejectWithValue(error.error)
    }
    
    
  }
);

// Order slice
const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setSelectedOrder: (state, action) => {
      state.selectedOrder = action.payload;
    },
    clearOrderNum: (state) => {
    state.orderNum = "";
  }, //결재완료 버튼 클릭 후 결재완료 페이지로 넘어가지 않는 문제 해결, orderNum 초기화
  },
  extraReducers: (builder) => {
    builder.addCase(createOrder.pending,(state,action)=>{
      state.loading=true
    })
    builder.addCase(createOrder.fulfilled,(state,action)=>{
      state.loading=false
      state.error=""
      state.orderNum=action.payload
    })
    builder.addCase(createOrder.rejected,(state,action)=>{
      state.loading = false
      state.error=action.payload
    })
    builder.addCase(getOrder.pending,(state,action)=>{
      state.loading=true
    })
    builder.addCase(getOrder.fulfilled,(state,action)=>{
      state.loading=false
      state.error=""
      state.orderList = action.payload.data;
    })
    builder.addCase(getOrder.rejected,(state,action)=>{
      state.loading = false
      state.error=action.payload})
    builder.addCase(getOrderList.pending,(state,action)=>{
      state.loading=true
    })
    builder.addCase(getOrderList.fulfilled,(state,action)=>{
      state.loading=false
      state.error=""
      state.orderList = action.payload.data;
      state.totalPageNum = action.payload.totalPageNum;
    })
    builder.addCase(getOrderList.rejected,(state,action)=>{
      state.loading = false
      state.error=action.payload})
  },
});

export const { setSelectedOrder,clearOrderNum } = orderSlice.actions;
export default orderSlice.reducer;
