import { render, screen, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'
import CardGrid from './components/CardGrid'

describe('App', () => {
  it('renders the heading', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /Memory Game/i }),
    ).toBeInTheDocument()
  })

  it('starts with a score and best score of 0', () => {
    render(<App />)
    expect(screen.getByText('Current Score:')).toBeInTheDocument()
    expect(screen.getByText('Best Score:')).toBeInTheDocument()
    expect(screen.getAllByText('0')).toHaveLength(2)

    const currentScore = screen.getByRole('group', { name: /current score/i })
    expect(within(currentScore).getByText('0')).toBeInTheDocument()

    const bestScore = screen.getByRole('group', { name : /best score/i })
    expect(within(bestScore).getByText('0')).toBeInTheDocument()
  })

  it('renders the cards', () => {
    render(<App />)

    let grid = screen.getByRole('region', { name: /cards/i })
    expect(within(grid).getAllByRole('button')).toHaveLength(12)
  })

  // TODO: add tests as you build the game logic, e.g.
  // it.todo('increments the score when a new card is clicked')
  // it.todo('resets the score when a card is clicked twice')
  // it.todo('updates the best score when beaten')
})
