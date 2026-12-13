const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

// 1234.5 -> "R$ 1.234,50". Accepts Prisma Decimal strings too.
export const brl = (value: number | string | null | undefined) =>
  currency.format(Number(value ?? 0))

export const formatDateTime = (value: Date | string | null | undefined) =>
  value
    ? new Date(value).toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : "-"

// Applies a mask like "###.###.###-##" when the digit count matches it.
export const mask = (value: string | null | undefined, pattern: string) => {
  if (!value) return null
  const digits = value.replace(/\D/g, "")
  if (digits.length !== pattern.split("#").length - 1) return value
  let i = 0
  return pattern.replace(/#/g, () => digits[i++])
}

export const formatDocument = (value: string | null | undefined) =>
  value?.replace(/\D/g, "").length === 14
    ? mask(value, "##.###.###/####-##")
    : mask(value, "###.###.###-##")

export const formatPhone = (value: string | null | undefined) =>
  value?.replace(/\D/g, "").length === 11
    ? mask(value, "(##) #####-####")
    : mask(value, "(##) ####-####")

export const paymentLabels: Record<string, string> = {
  dinheiro: "Dinheiro",
  pix: "Pix",
  cartao: "Cartão",
  // Values saved by older versions of the app.
  cash: "Dinheiro",
  card: "Cartão",
  credit: "Cartão",
  debit: "Cartão",
}

// Lowercase without accents, for search: "Bonés" -> "bones".
export const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
