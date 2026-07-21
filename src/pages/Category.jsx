import { useParams } from 'react-router-dom'
import { useState, useMemo } from 'react'
import { getProducts, getCategories } from '../api/endpoints'
import { useFetch } from '../hooks/useFetch'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { formatPrice } from '../utils/format'

const PER_PAGE = 8

export default function Category() {
  const { slug } = useParams()
  const { data: products, loading, error, refetch } = useFetch(
    () => getProducts({ category: slug }),
    [slug]
  )
  const { data: categories } = useFetch(() => getCategories(), [])
  const catName = categories?.find((c) => c.slug === slug)?.name || slug

  const [sort, setSort] = useState('popular')
  const [brand, setBrand] = useState('all')
  const [maxPrice, setMaxPrice] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [page, setPage] = useState(1)

  // Mavjud brendlar ro'yxati
  const brands = useMemo(() => {
    if (!products) return []
    return [...new Set(products.map((p) => p.brand))]
  }, [products])

  // Filter + sort
  const filtered = useMemo(() => {
    if (!products) return []
    let result = [...products]
    if (brand !== 'all') result = result.filter((p) => p.brand === brand)
    if (maxPrice) result = result.filter((p) => p.price <= Number(maxPrice))
    if (minRating) result = result.filter((p) => p.rating >= minRating)

    switch (sort) {
      case 'cheap': result.sort((a, b) => a.price - b.price); break
      case 'expensive': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
      default: result.sort((a, b) => b.sold - a.sold) // popular
    }
    return result
  }, [products, brand, maxPrice, minRating, sort])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const resetPage = (setter) => (val) => { setter(val); setPage(1) }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6 capitalize">{catName}</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filter sidebar */}
        <aside className="lg:w-64 shrink-0 space-y-5 bg-white p-5 rounded-2xl shadow-card h-fit">
          <div>
            <label className="block text-sm font-semibold mb-2">Saralash</label>
            <select
              value={sort}
              onChange={(e) => resetPage(setSort)(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-bg outline-none focus:ring-2 ring-primary"
            >
              <option value="popular">Mashhur</option>
              <option value="cheap">Arzon → Qimmat</option>
              <option value="expensive">Qimmat → Arzon</option>
              <option value="rating">Reyting bo'yicha</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Brend</label>
            <select
              value={brand}
              onChange={(e) => resetPage(setBrand)(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-bg outline-none focus:ring-2 ring-primary"
            >
              <option value="all">Barchasi</option>
              {brands.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Maksimal narx</label>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => resetPage(setMaxPrice)(e.target.value)}
              placeholder="so'm"
              className="w-full p-2.5 rounded-xl bg-bg outline-none focus:ring-2 ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Minimal reyting</label>
            <div className="flex gap-2">
              {[0, 4, 4.5].map((r) => (
                <button
                  key={r}
                  onClick={() => resetPage(setMinRating)(r)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                    minRating === r ? 'bg-primary text-white' : 'bg-bg text-gray-600'
                  }`}
                >
                  {r === 0 ? 'Barchasi' : `${r}+`}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => { setBrand('all'); setMaxPrice(''); setMinRating(0); setSort('popular'); setPage(1) }}
            className="w-full py-2 text-sm text-primary font-semibold hover:underline"
          >
            Filtrni tozalash
          </button>
        </aside>

        {/* Mahsulotlar */}
        <div className="flex-1">
          {error ? (
            <ErrorState onRetry={refetch} />
          ) : loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState icon="🔍" title="Mahsulot topilmadi" text="Filtr shartlarini o'zgartiring." />
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-4">{filtered.length} ta mahsulot topildi</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {paged.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 rounded-xl font-semibold transition ${
                        page === i + 1 ? 'bg-primary text-white' : 'bg-white shadow-card hover:shadow-hover'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
