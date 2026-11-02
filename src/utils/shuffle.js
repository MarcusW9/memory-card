// Fisher–Yates shuffle. Returns a new array, so it's safe to use with state.
export function shuffle (array) {
  const copy = [...array]
  for (let i = (copy.length - 1); i > 0; i-- ) {
    let j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

