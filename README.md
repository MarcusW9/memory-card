# Memory Card

A memory game built with React for [The Odin Project](https://www.theodinproject.com/lessons/node-path-react-new-memory-card). Click each card only once. The cards shuffle after every click.

## Project requirements

- [ ] Show a scoreboard with the **current score** and the **best score**
- [ ] Show a grid of cards, each with an image and a name, fetched from an external API (`src/api/fetchCards.js`)
- [ ] 12 cards 3 rows of 4
- [ ] Clicking a card shuffles the cards into a random order (`src/utils/shuffle.js`)
- [ ] Clicking a new card increases the score; clicking a card twice resets it
- [ ] Update the best score when the current score beats it
- [ ] Fetch data in a `useEffect`, and handle loading and error states
- [ ] Style it
- [ ] Deploy it (Netlify config included, see below)

## Starter structure

```
src/
├── App.jsx                 # Game state + click handler (TODOs inside)
├── App.css                 # Layout and card styles
├── App.test.jsx            # Starter tests, add more as you build
├── api/fetchCards.js       # TODO: fetch card data (PokéAPI example)
├── components/
│   ├── Scoreboard.jsx      # Current + best score
│   ├── CardGrid.jsx        # Renders the list of cards
│   └── Card.jsx            # A single clickable card
└── utils/
    ├── shuffle.js          # Fisher–Yates shuffle (returns a new array)
    └── shuffle.test.js
```

## Stack

| Tool                                                                                   | Purpose                                 |
| -------------------------------------------------------------------------------------- | --------------------------------------- |
| [pnpm](https://pnpm.io/)                                                               | Package manager                         |
| [Vite](https://vite.dev/)                                                              | Dev server and bundler                  |
| [React](https://react.dev/)                                                            | UI library                              |
| [Vitest](https://vitest.dev/)                                                          | Test runner (Jest-compatible API)       |
| [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) | Render and query components in tests    |
| [user-event](https://testing-library.com/docs/user-event/intro)                        | Simulate real user interactions         |
| [jest-dom](https://github.com/testing-library/jest-dom)                                | DOM matchers like `toBeInTheDocument()` |
| [jsdom](https://github.com/jsdom/jsdom)                                                | Browser-like environment for tests      |
| [oxlint](https://oxc.rs/docs/guide/usage/linter)                                       | Linter                                  |
| [Prettier](https://prettier.io/)                                                       | Formatter                               |

## Getting started

```bash
corepack enable   # once per machine, provides pnpm
pnpm install
pnpm dev
```

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `pnpm dev`     | Start the dev server with hot reload |
| `pnpm test`    | Run tests in watch mode              |
| `pnpm build`   | Build for production into `dist/`    |
| `pnpm preview` | Serve the production build locally   |
| `pnpm lint`    | Lint with oxlint                     |
| `pnpm format`  | Format all files with Prettier       |

## Testing

Tests live next to the component they test, named `*.test.jsx`. Vitest globals (`describe`, `it`, `expect`) are enabled, but importing them explicitly also works.

```jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

it('increments the counter on click', async () => {
  const user = userEvent.setup()
  render(<App />)
  const button = screen.getByRole('button', { name: /count is 0/i })
  await user.click(button)
  expect(button).toHaveTextContent('Count is 1')
})
```

Prefer queries that reflect how users find elements: `getByRole`, `getByLabelText`, `getByText`.

### Notes: stubbing `fetch` in tests

`Card` fetches from the PokéAPI on mount. Tests should never hit the real network (slow, flaky, and the data can change), so the global `fetch` is replaced with a **stub**: a fake that returns a canned answer.

```jsx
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
```

How to read it, outside in:

- `beforeEach(fn)` runs `fn` before every test in the file, so each test starts with a fresh fake.
- `vi.stubGlobal('fetch', X)` replaces the global `fetch` with `X` for the test.
- `vi.fn()` creates a fake function that records how it was called.
- `.mockResolvedValue(Y)` makes it return a promise that resolves to `Y`, which matches `await fetch(...)`.
- `Y` mimics a real response: `ok` (read by `if (!response.ok)`) and a `json()` method (read by `await response.json()`).
- The extra parentheses around `({ ... })` make JS read it as an object literal, not a function body.

The stub only needs the fields `Card` actually reads (`name`, `sprites.front_default`, `types[].type.name`). If `Card` starts reading a new field, add it to the stub too.

Vocabulary: a **stub** returns a fixed value, a **mock** is a fake you also assert on (was it called, with what?), and a **spy** wraps the real function so you can watch calls. `vi.fn()` can act as either of the first two.

Vitest vs Jest: the API is almost the same, with `vi.fn()` / `vi.mock()` / `vi.spyOn()` in place of `jest.*`. Run `pnpm test` for watch mode or `pnpm test --run` for a single run.

Async tips: use `await screen.findByText(...)` to wait for fetched content (`getByText` checks immediately and fails if the data isn't there yet).

## Deploying to Netlify

`netlify.toml` tells Netlify to run `pnpm build` and publish `dist/`.

One-time setup: in Netlify, **Add new site → Import an existing project**, pick this repo, and keep the defaults. Every push to `main` then redeploys the site.

GitHub Actions (`.github/workflows/ci.yml`) runs lint and tests on every push and pull request.
