import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useCartStore } from '../store/cartStore'
import { useWishlistStore } from '../store/wishlistStore'
import { formatPrice, discountPercent } from '../utils/format'

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem)
  const toggleWish = useWishlistStore((s) => s.toggle)
  const isWished = useWishlistStore((s) => s.isWished(product.id))
  const discount = discountPercent(product.oldPrice, product.price)

  const handleAdd = (e) => {
    e.preventDefault()
    addItem(product)
    toast.success('Savatga qo\'shildi')
  }

  const handleWish = (e) => {
    e.preventDefault()
    toggleWish(product)
    toast(isWished ? 'Sevimlilardan olib tashlandi' : 'Sevimlilarga qo\'shildi', { icon: '❤️' })
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-2xl shadow-card hover:shadow-hover transition-all overflow-hidden flex flex-col"
    >
      <div className="relative aspect-square bg-bg overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded-lg">
            -{discount}%
          </span>
        )}
        <button
          onClick={handleWish}
          aria-label="Sevimlilarga qo'shish"
          className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition"
        >
          <svg width="18" height="18" fill={isWished ? '#FF5722' : 'none'} stroke={isWished ? '#FF5722' : '#666'} strokeWidth="2" viewBox="0 0 24 24">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </button>
      </div>

      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-sm font-medium line-clamp-2 min-h-[40px] group-hover:text-primary transition">
          {product.title}
        </h3>

        <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
          <svg width="14" height="14" fill="#FFB800" viewBox="0 0 24 24">
            <path d="M12 2l3 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.9 21l1.2-6.8-5-4.9 6.9-1z" />
          </svg>
          <span className="text-gray-600 font-medium">{product.rating}</span>
          <span>• {product.sold} sotilgan</span>
        </div>

        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-base">{formatPrice(product.price)}</span>
          </div>
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
          )}

          <button
            onClick={handleAdd}
            className="mt-2 w-full py-2 rounded-xl bg-primary/10 text-primary font-semibold text-sm hover:bg-primary hover:text-white transition"
          >
            Savatga
          </button>
        </div>
      </div>
    </Link>
  )
}
