import axios from 'axios'

export const fetchProducts = async (url) => {
  const endpoint = url || 'https://example.com/api/products'
  const res = await axios.get(endpoint)
  return res.data
}

export const postContact = async (endpoint, payload) => {
  const res = await axios.post(endpoint, payload)
  return res.data
}