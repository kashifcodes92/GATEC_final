import axios from 'axios'

// Base URL for the local Docker environment, provided by the backend team
const BASE_URL = 'http://localhost:4444'

export const fetchProducts = async () => {
  // GET /products endpoint
  const endpoint = `${BASE_URL}/products`
  const res = await axios.get(endpoint)
  return res.data
}

export const postContact = async (payload) => {
  // POST /contact_us endpoint
  const endpoint = `${BASE_URL}/contact_us`
  const res = await axios.post(endpoint, payload)
  return res.data
}