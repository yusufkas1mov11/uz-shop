import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '../store/cartStore'
import { formatPrice } from '../utils/format'
import EmptyState from '../components/EmptyState'

export default function Cart() {
  const navigate = useNavigate()
  const { items, updateQty, removeItem, totalPrice } = useCartStore()

  if (items.length === 0) {
    return (
      <EmptyState
        icon="🛒"
        title="Savat bo'sh"
        text="Hali hech narsa qo'shmadingiz."
        action={{ to: '/', label: 'Xaridni boshlash' }}
      />
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">Savat</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Ro'yxat */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-card p-4 flex gap-4">
              <Link to={`/product/${item.id}`} className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-bg">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </Link>

              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.id}`} className="font-medium line-clamp-2 hover:text-primary">
                  {item.title}
                </Link>
                <p className="text-primary font-bold mt-1">{formatPrice(item.price)}</p>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center bg-bg rounded-xl">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-9 h-9 text-lg font-bold text-primary">−</button>
                    <span className="w-8 text-center font-semibold">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-9 h-9 text-lg font-bold text-primary">+</button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-sm text-red-500 hover:underline">
                    O'chirish
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Xulosa */}
        <div className="bg-white rounded-2xl shadow-card p-5 h-fit sticky top-24">
          <h3 className="font-bold mb-4">Buyurtma xulosasi</h3>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-500">Mahsulotlar</span>
            <span>{items.reduce((s, i) => s + i.qty, 0)} dona</span>
          </div>
          <div className="flex justify-between text-sm mb-4">
            <span className="text-gray-500">Yetkazib berish</span>
            <span className="text-green-600">Bepul</span>
          </div>
          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Jami</span>
            <span className="text-primary">{formatPrice(totalPrice())}</span>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="w-full mt-5 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition"
          >
            Rasmiylashtirish
          </button>
        </div>
      </div>
    </div>
  )
}
