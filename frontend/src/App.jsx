import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './components/Login';
import RegisterUser from './components/user/RegisterUser';
import RegisterSeller from './components/seller/RegisterSeller';
import RegisterShop from './components/shop/RegisterShop';

function App() {

  return (
    <>
<BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register/user" element={<RegisterUser />} />
        <Route path="/register/seller" element={<RegisterSeller />} />
        <Route path="/register/shop" element={<RegisterShop />} />

      </Routes>
</BrowserRouter>
    </>
  )
}

export default App
