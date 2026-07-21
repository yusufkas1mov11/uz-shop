import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { getProduct } from '../api/endpoints'
import { useFetch } from '../hooks/useFetch'
import Loader from '../components/Loader'
import ErrorState from '../components/ErrorState'
import { useCartStore } from '../store/cartStore'
import { useWishlistStore } from '../store/wishlistStore'
import { formatPrice, discountPercent } from '../utils/format'

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: product, loading, error, refetch } = useFetch(() => getProduct(id), [id])
  const [qty, setQty] = useState(1)

  const addItem = useCartStore((s) => s.addItem)
  const toggleWish = useWishlistStore((s) => s.toggle)
  const isWished = useWishlistStore((s) => (product ? s.isWished(product.id) : false))

  if (loading) return <Loader />
  if (error) return <ErrorState onRetry={refetch} />
  if (!product) return null

  const discount = discountPercent(product.oldPrice, product.price)

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    toast.success(`${qty} dona savatga qo'shildi`)
  }

  const handleBuyNow = () => {
    for (let i = 0; i < qty; i++) addItem(product)
    navigate('/checkout')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Rasm galereyasi */}
        <div>
          <div className="bg-white rounded-2xl shadow-card overflow-hidden aspect-square relative">
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-accent text-white text-sm font-bold px-3 py-1.5 rounded-lg">
                -{discount}%
              </span>
            )}
          </div>
          {/* Kichik rasmlar (bir xil rasm — demo) */}
          <div className="flex gap-3 mt-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-20 h-20 rounded-xl bg-white shadow-card overflow-hidden border-2 border-transparent hover:border-primary cursor-pointer">
                <img src={product.image} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Ma'lumot */}
        <div>
          <span className="text-sm text-primary font-medium">{product.brand}</span>
          <h1 className="text-2xl font-bold mt-1 mb-3">{product.title}</h1>

          <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
            <span className="flex items-center gap-1">
              <svg width="16" height="16" fill="#FFB800" viewBox="0 0 24 24">
                <path d="M12 2l3 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.9 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
              <span className="font-semibold text-gray-800">{product.rating}</span>
            </span>
            <span>• {product.sold} ta sotilgan</span>
            <span className={product.stock > 0 ? 'text-green-600' : 'text-red-500'}>
              • {product.stock > 0 ? `Omborda: ${product.stock} dona` : 'Tugagan'}
            </span>
          </div>

          <div className="bg-white rounded-2xl shadow-card p-5 mb-4">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-extrabold">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
              )}
            </div>

            {/* Miqdor */}
            <div className="flex items-center gap-4 mt-5">
              <span className="text-sm font-medium">Miqdor:</span>
              <div className="flex items-center bg-bg rounded-xl">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 text-xl font-bold text-primary">−</button>
                <span className="w-10 text-center font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="w-10 h-10 text-xl font-bold text-primary">+</button>
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <button onClick={handleAdd} className="flex-1 py-3 rounded-xl bg-primary/10 text-primary font-bold hover:bg-primary hover:text-white transition">
                Savatga qo'shish
              </button>
              <button onClick={handleBuyNow} className="flex-1 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition">
                Hozir sotib olish
              </button>
              <button
                onClick={() => toggleWish(product)}
                aria-label="Sevimlilar"
                className="w-12 shrink-0 rounded-xl bg-bg flex items-center justify-center hover:bg-gray-200 transition"
              >
                <svg width="22" height="22" fill={isWished ? '#FF5722' : 'none'} stroke={isWished ? '#FF5722' : '#666'} strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Tavsif */}
          <div className="bg-white rounded-2xl shadow-card p-5 mb-4">
            <h3 className="font-bold mb-2">Tavsif</h3>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {/* Sotuvchi */}
          {product.seller && (
            <div className="bg-white rounded-2xl shadow-card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
                {product.seller.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{product.seller.name}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <svg width="12" height="12" fill="#FFB800" viewBox="0 0 24 24">
                    <path d="M12 2l3 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.9 21l1.2-6.8-5-4.9 6.9-1z" />
                  </svg>
                  {product.seller.rating} • {product.seller.reviewsCount} ta sharh
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-bg text-gray-500 shrink-0">
                Sotuvchi
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
