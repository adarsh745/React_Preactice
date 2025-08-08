import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { act } from "react";



const counter=createSlice(
    {
        name:"counter",
        initialState:
        {
            value:10,

        },
        reducers:
        {
            setValue:(state)=>
            {
                 state.value += 1
            }
        },
     
       }
    
)

const { setValue } = counter.actions;
export default counter.reducer;