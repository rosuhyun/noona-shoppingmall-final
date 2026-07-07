import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import { showToastMessage } from "../common/uiSlice";
import api from "../../utils/api";
import { initialCart } from "../cart/cartSlice";

export const loginWithEmail = createAsyncThunk(
  "user/loginWithEmail",
  async ({ email, password }, { rejectWithValue }) => {
    try{
      const response=await api.post("/auth/login",{email,password})
      //성공
      //Loginpage
      //토큰 저장 : 1. local storage(브라우저에 저장) 2. session storage(세션기간에만 저장, 브라우저가 새로고침이 되도 유지, 브라우저 끄면 유지 안됨)
      sessionStorage.setItem("token",response.data.token)
      return response.data;
    }catch(error){
      //실패시 생긴 error값을 reducer에 저장
      return rejectWithValue(error.error)
    }
  }
);

export const loginWithGoogle = createAsyncThunk(
  "user/loginWithGoogle",
  async (token, { rejectWithValue }) => {
    try{
      const response = await api.post("/auth/google",{token})
      sessionStorage.setItem("token",response.data.token)
        return response.data.user
    }catch(error){
return rejectWithValue(error.error)
    }

  }
);

export const logout = () => (dispatch) => {
  sessionStorage.removeItem("token");
  dispatch(clearUser());
  dispatch(initialCart());
};
export const registerUser = createAsyncThunk(
  "user/registerUser",
  async (
    { email, name, password, navigate },
    { dispatch, rejectWithValue }
  ) => {
    try{
      const response = await api.post("/user",{email,name,password})
      //성공
      //1.성공 토스트 메세지 보여주기
      dispatch(showToastMessage({message:"회원가입을 성공했습니다!",status:"success"}))
      //2.로그인페이지로 리다이렉트
      navigate('/login')
      return response.data.data
    }catch(error){
      //실패
      //1.실패 토스트 메세지를 보여준다.
      dispatch(showToastMessage({message:"회원가입에 실패했습니다.",status:"error"}))
      //2.에러값을 저장한다. 
      return rejectWithValue(error.error)

    }
  }
);

export const loginWithToken = createAsyncThunk(
  "user/loginWithToken",
  //궂이 getItem으로 토큰 읽어올 필요 없음. api.js에 토큰값 세팅함. headers, authorization에 설정 해둠. 그걸 header에 붙혀 버림 
  async (_, { rejectWithValue }) => {
    try{
      const response = await api.get("/user/me")
      return response.data
    }catch(error){
      return rejectWithValue(error.error)
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    loading: false,
    loginError: null,
    registrationError: null,
    success: false,
  },
  reducers: {
    clearErrors: (state) => {
      state.loginError = null;
      state.registrationError = null;
    },
    clearUser: (state)=>{
      state.user = null;
      state.loading = false;
      state.loginError = null;
      state.registrationError = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(registerUser.pending,(state)=>{
        state.loading=true
    })
    .addCase(registerUser.fulfilled,(state)=>{
        state.loading=false;
        state.registrationError=null
    })
    .addCase(registerUser.rejected,(state,action)=>{
        state.loading=false;
        state.registrationError=action.payload;
    })
    .addCase(loginWithEmail.pending,(state)=>{
        state.loading=true
    })
    .addCase(loginWithEmail.fulfilled,(state,action)=>{
      state.loading = false;
      state.user = action.payload.user
      state.loginError= null;
    })
    .addCase(loginWithEmail.rejected,(state,action)=>{
      state.loading = false;
      state.loginError=action.payload;
    })
    
    .addCase(loginWithToken.fulfilled,(state,action)=>{
      state.user = action.payload.user
    })
    .addCase(loginWithGoogle.pending,(state,action)=>{
      state.loading=true
    })
    .addCase(loginWithGoogle.fulfilled,(state,action)=>{
      state.loading = false;
      state.user = action.payload
      state.loginError= null;
    })
    .addCase(loginWithGoogle.rejected,(state,action)=>{ 
      state.loading = false;
      state.loginError=action.payload;
    })
    
  }
});
export const { clearErrors, clearUser } = userSlice.actions;
export default userSlice.reducer;
