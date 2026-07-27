import React from 'react'
import CreateAcount from './Pages/CreateAccont'
import Login from './Pages/Login'
import Home from './Pages/Home'
import Shop from './Pages/Shop'
import ProductDetail from './Pages/ProductDetail'
import AppLayout from './Components/AppLayout'
import ProtectedRoute from './Components/ProtectedRoute'
import PublicRoute from './Components/PublicRoute'
import { Navigate, Route, Routes } from 'react-router'
import About from './Pages/About'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<CreateAcount />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/products/:productId" element={<ProductDetail />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
