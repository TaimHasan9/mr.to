// Using DummyJSON as a free API for products
const API_BASE = 'https://dummyjson.com'

export const fetchProducts = async (limit = 10, skip = 0) => {
  try {
    const response = await fetch(`${API_BASE}/products?limit=${limit}&skip=${skip}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching products:', error)
    return { products: [], total: 0 }
  }
}

export const fetchProduct = async (id) => {
  try {
    const response = await fetch(`${API_BASE}/products/${id}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching product:', error)
    return null
  }
}

export const fetchCategories = async () => {
  try {
    const response = await fetch(`${API_BASE}/products/categories`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export const fetchProductsByCategory = async (category, limit = 10) => {
  try {
    const response = await fetch(`${API_BASE}/products/category/${category}?limit=${limit}`)
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error fetching products by category:', error)
    return { products: [], total: 0 }
  }
}