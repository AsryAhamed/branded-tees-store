import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useStore } from './store/useStore'
import { getCurrentUser } from './lib/supabase'
import Layout from './components/layout/Layout'

// Public Pages
import Home from './pages/Home'
import Shop from './pages/Shop'
import MensPage from './pages/MensPage'
import LadiesPage from './pages/LadiesPage'
import ChildrenPage from './pages/ChildrenPage'
import Gallery from './pages/Gallery'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'

// Auth Pages
import Login from './pages/Login'
import Register from './pages/Register'

// User Pages
import Profile from './pages/Profile'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'

// Admin Pages
import Dashboard from './pages/admin/Dashboard'
import AddProduct from './pages/admin/AddProduct'
import ManageProducts from './pages/admin/ManageProducts'
import ManageBrands from './pages/admin/ManageBrands'

// Protected Route Components
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useStore()
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" replace />
  }
  
  return children
}

function App() {
  const { setUser, isDarkMode } = useStore()

  useEffect(() => {
    // Check for existing user session
    const checkUser = async () => {
      const user = await getCurrentUser()
      if (user) {
        setUser(user)
      }
    }
    checkUser()
  }, [setUser])

  useEffect(() => {
    // Apply theme class to body
    if (isDarkMode) {
      document.body.classList.remove('light')
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
      document.body.classList.add('light')
    }
  }, [isDarkMode])

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes with Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/mens" element={<MensPage />} />
          <Route path="/ladies" element={<LadiesPage />} />
          <Route path="/children" element={<ChildrenPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected User Routes */}
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute adminOnly>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/add-product" 
            element={
              <ProtectedRoute adminOnly>
                <AddProduct />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/manage-products" 
            element={
              <ProtectedRoute adminOnly>
                <ManageProducts />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/manage-brands" 
            element={
              <ProtectedRoute adminOnly>
                <ManageBrands />
              </ProtectedRoute>
            } 
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App