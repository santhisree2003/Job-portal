
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name:"auth",
    initialState:{
        loading:false,
        user:null
    },
    reducers:{
        // actions
        setLoading:(state, action) => {
            state.loading = action.payload;
        },
        setUser:(state, action) => {
            state.user = action.payload;
        }
    }
});

export const login = async (credentials) => {
    const response = await api.login(credentials);
    if (response.success) {
        dispatch(setUser (response.user)); // Ensure response.user has the correct role
    }
};


export const {setLoading, setUser} = authSlice.actions;
export default authSlice.reducer;
