// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Calculate discounted price
export const getDiscountedPrice = (price, discount) => {
  if (!discount) return price
  return price * (1 - discount / 100)
}

// Get product availability
export const getStockStatus = (stock) => {
  if (stock > 10) return { status: 'In Stock', color: 'green' }
  if (stock > 0) return { status: 'Low Stock', color: 'yellow' }
  return { status: 'Out of Stock', color: 'red' }
}

// Validate email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

// Generate order ID
export const generateOrderId = () => {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
}