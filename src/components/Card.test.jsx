import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Card from './Card'

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      name: 'bulbasaur',
      sprites: { front_default: 'x.png' },
      types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
    }),
  }))
})