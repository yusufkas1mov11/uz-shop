import { useState, useEffect, useCallback } from 'react'

// Umumiy fetch hook — loading / error / data holatlarini boshqaradi.
// fn — promise qaytaruvchi funksiya, deps — qayta yuklash uchun bog'liqliklar.
export function useFetch(fn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(() => {
    setLoading(true)
    setError(null)
    fn()
      .then(setData)
      .catch((e) => setError(e))
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    load()
  }, [load])

  return { data, loading, error, refetch: load }
}
