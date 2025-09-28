import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: [],

};


const todoSlice = createSlice ({
    name: "todo-slice",
    initialState,
    reducers: {
          addedData(state, {payload}) {
            state.data = [...state.data, payload]
          }
    }

})

export const {addedData} = todoSlice.actions;
export default todoSlice.reducer;