import React from 'react'
import { useEffect } from "react";
import Home from './pages/home.jsx'
import getCurrentUser from './features/getCurrentUser.js'
import { useDispatch } from 'react-redux';
import { setUserdata } from './redux/userSlice.js';

function App() {

  const dispatch=useDispatch()
  useEffect(() => {
  const getUser = async () => {
    const user = await getCurrentUser();
    dispatch(setUserdata(user));
  };

  getUser();
}, []);

  return (
    <Home/>
  )
}

export default App