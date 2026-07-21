import { useWishlistStore } from '../store/wishlistStore'
import ProductCard from '../components/ProductCard'
import EmptyState from '../components/EmptyState'

export default function Wishlist() {
  const items = useWishlistStore((s) => s.items)

  if (items.length === 0) {
    return (
      <EmptyState
        icon="❤️"
        title="Sevimlilar bo'sh"
        text="Yoqtirgan mahsulotlaringizni bu yerda saqlang."
        action={{ to: '/', label: 'Mahsulotlarni ko\'rish' }}
      />
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">Sevimlilar</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
