// shortcut: fixed Brasília offset (-03:00), change if the store moves time zone.
const OFFSET = "-03:00"

// "2026-12-13" -> the first and last instant of that day in the store's time zone.
export const dayRange = (from: string, to: string = from) => ({
  gte: new Date(`${from}T00:00:00${OFFSET}`),
  lte: new Date(`${to}T23:59:59.999${OFFSET}`),
})

// Today as "yyyy-mm-dd" in the store's time zone.
export const today = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" })
