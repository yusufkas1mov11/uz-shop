// Narxni "15 990 000 so'm" ko'rinishida formatlash
export const formatPrice = (price) =>
  new Intl.NumberFormat('uz-UZ').format(price) + " so'm"

// Chegirma foizi
export const discountPercent = (oldPrice, price) =>
  oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0

// Debounce — qidiruv uchun
export function debounce(fn, delay = 400) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
