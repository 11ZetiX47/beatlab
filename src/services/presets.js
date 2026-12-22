export const PAGE = 4
export function select(list, { query = '', genre = '', sort = 'name', onlyFavorites = false, favorites = [], page = 1 }) {
  const found = list
    .filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()) && (!genre || p.genre === genre) && (!onlyFavorites || favorites.includes(p.id)))
    .sort((a, b) => (sort === 'bpm' ? a.bpm - b.bpm : a.name.localeCompare(b.name, 'uk')))
  const pages = Math.max(1, Math.ceil(found.length / PAGE))
  const current = Math.min(page, pages)
  return { items: found.slice((current - 1) * PAGE, current * PAGE), pages, page: current }
}
