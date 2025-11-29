
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layouts from './components/layouts/Layouts'
import Home from './pages/Home'
import MyCart from './pages/MyCart'
import Login from './pages/Login'
import Signup from './pages/Signup'
import PrivateRoute from './routes/PrivateRoute'
import Checkout from './pages/Checkout'
import Invoice from './pages/Invoice'


function App() {
  return (
    <>
     <Routes>
        <Route path="/" element={<Layouts />}>
          <Route index element={<Home />} />
          <Route path="/my-cart" element={<MyCart />} />
          <Route path="/checkout" element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          } />
          <Route path="/invoice" element={
            <PrivateRoute>
              <Invoice />
            </PrivateRoute>
          } />
        </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

     </Routes>
    </>
  )
}

export default App
