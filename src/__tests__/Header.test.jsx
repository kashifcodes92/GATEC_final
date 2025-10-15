import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Header from '../components/Header'

test('renders logo and navigation links', () => {
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  )

  // FIX APPLIED: The alt text was changed from "Gatec" to "Global Alliance Technology"
  // We update the test to look for the correct alt text for the logo image.
  expect(screen.getByAltText(/Global Alliance Technology/i)).toBeInTheDocument() 
  
  expect(screen.getByText(/Home/i)).toBeInTheDocument()
  expect(screen.getByText(/Products/i)).toBeInTheDocument()
  expect(screen.getByText(/Contact/i)).toBeInTheDocument()
})