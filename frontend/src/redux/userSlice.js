import { createSlice } from "@reduxjs/toolkit";

// This file executes once when it is imported.

const userSlice = createSlice({
    // createSlice automatically creates:
    // 1. initialState
    // 2. reducer function
    // 3. action creators

    name: "user",

    // Initial state of this slice
    initialState: {
        userData: null
    },

    reducers: {
        // Reducer function
        // 'state' is the current state
        // 'action.payload' is the data passed while dispatching
        setUserdata: (state, action) => {
            state.userData = action.payload;
        }
    }
});

// Export the action creator so components can dispatch it.
// Example: dispatch(setUserdata(user))
export const { setUserdata } = userSlice.actions;

// Export the reducer so it can be added to the Redux store.
// Whenever an action is dispatched, Redux calls this reducer
// to determine how the user state should be updated.
export default userSlice.reducer;