import { useSearchParams } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { searchProducts } from '../api/endpoints'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import EmptyState from '../components/EmptyState'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const [input, setInput] = useState(query)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const timer = useRef(null)

  // Debounce bilan qidiruv
  useEffect(() => {
    if (!input.trim()) { setResults([]); return }
    setLoading(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      searchProducts(input.trim())
        .then(setResults)
        .finally(() => setLoading(false))
      setParams({ q: input.trim() }, { replace: true })
    }, 400)
    return () => clearTimeout(timer.current)
  }, [input, setParams])

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="max-w-xl mb-6">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
          placeholder="Mahsulot qidirish..."
          className="w-full p-3.5 rounded-xl bg-white shadow-card outline-none focus:ring-2 ring-primary"
        />
      </div>

      {input.trim() && (
        <h1 className="text-lg font-semibold mb-4">
          "{input}" bo'yicha natijalar {!loading && `(${results.length})`}
        </h1>
      )}

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => <ProductSkeleton key={i} />)}
        </div>
      ) : input.trim() && results.length === 0 ? (
        <EmptyState icon="🔍" title="Hech narsa topilmadi" text="Boshqa so'z bilan qidirib ko'ring." />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
