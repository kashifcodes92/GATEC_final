import React from 'react'
import { render, screen } from '@testing-library/react'
import ProductCard from '../components/ProductCard'

const sample = {
  name: 'Test Product',
  description: 'A test product',
  category: 'Test',
  pictures: ['https://example.com/image.jpg']
}

test('renders product card with name, description, and image', () => {
  render(<ProductCard p={sample} />)
  
  // FIX APPLIED: Use getByRole('heading') to specifically target the <h3> product name, 
  // which avoids the conflict with the <img> alt text.
  expect(screen.getByRole('heading', { name: /Test Product/i })).toBeInTheDocument()
  
  // This assertion for the description is unique and fine as is.
  expect(screen.getByText(/A test product/i)).toBeInTheDocument()
  
  // Asserting the image. Using the alt text is a robust way to find the image role.
  const img = screen.getByRole('img', { name: /Test Product/i })
  expect(img).toHaveAttribute('src', sample.pictures[0])
})