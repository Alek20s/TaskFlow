
// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest'
import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from '../App'

afterEach(() => {
  cleanup()
})

describe('TaskFlow', () => {
  it('adds a task', () => {
    render(<App />)

    fireEvent.change(screen.getByPlaceholderText('Enter a task'), {
      target: { value: 'Buy groceries' }
    })

    fireEvent.click(screen.getByText('Add'))

    expect(screen.getByText('Buy groceries')).toBeInTheDocument()
  })

  it('marks a task as completed', () => {
    render(<App />)

    fireEvent.change(screen.getByPlaceholderText('Enter a task'), {
      target: { value: 'Buy groceries' }
    })

    fireEvent.click(screen.getByText('Add'))
    fireEvent.click(screen.getByRole('checkbox'))

    expect(screen.getByText('Buy groceries'))
      .toHaveStyle({ textDecoration: 'line-through' })
  })

  it('deletes a task', () => {
    render(<App />)

    fireEvent.change(screen.getByPlaceholderText('Enter a task'), {
      target: { value: 'Buy groceries' }
    })

    fireEvent.click(screen.getByText('Add'))
    fireEvent.click(screen.getByText('Delete'))

    expect(screen.queryByText('Buy groceries')).not.toBeInTheDocument()
  })
})
