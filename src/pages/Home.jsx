import { getProducts, getCategories } from '../api/endpoints'
import { useFetch } from '../hooks/useFetch'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import ErrorState from '../components/ErrorState'
import CategoryPills from '../components/CategoryPills'
import { Link } from 'react-router-dom'

export default function Home() {
  const { data: products, loading, error, refetch } = useFetch(() => getProducts(), [])
  const { data: categories } = useFetch(() => getCategories(), [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-primary to-primary-light p-8 sm:p-12 text-white mb-8 relative overflow-hidden">
        <div className="relative z-10 max-w-md">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 leading-tight">
            Katta chegirmalar mavsumi
          </h1>
          <p className="text-white/90 mb-6">
            Eng mashhur texnika va gadjetlar 50% gacha arzon narxda.
          </p>
          <Link
            to="/category/phones"
            className="inline-block px-6 py-3 bg-white text-primary font-bold rounded-xl hover:scale-105 transition"
          >
            Xarid qilish
          </Link>
        </div>
        <div className="absolute -right-8 -bottom-8 text-[180px] opacity-20 select-none">🛍️</div>
      </div>

      {/* Kategoriyalar */}
      {categories && (
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Kategoriyalar</h2>
          <CategoryPills categories={categories} />
        </section>
      )}

      {/* Mashhur mahsulotlar */}
      <section>
        <h2 className="text-xl font-bold mb-4">Mashhur mahsulotlar</h2>

        {error ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {loading
              ? Array.from({ length: 10 }).map((_, i) => <ProductSkeleton key={i} />)
              : products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  )
}
