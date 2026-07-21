import { getOrders } from '../api/endpoints'
import { useFetch } from '../hooks/useFetch'
import { useAuthStore } from '../store/authStore'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'
import { formatPrice } from '../utils/format'

export default function Orders() {
  const user = useAuthStore((s) => s.user)
  const { data: orders, loading } = useFetch(
    () => getOrders(user?.id || 'guest'),
    [user]
  )

  if (loading) return <Loader />

  if (!orders || orders.length === 0) {
    return (
      <EmptyState
        icon="📦"
        title="Buyurtmalar yo'q"
        text="Hali buyurtma bermadingiz."
        action={{ to: '/', label: 'Xaridni boshlash' }}
      />
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">Mening buyurtmalarim</h1>
      <div className="space-y-4">
        {orders.slice().reverse().map((order) => (
          <div key={order.id} className="bg-white rounded-2xl shadow-card p-5">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="font-bold">Buyurtma #{order.id}</span>
                <p className="text-xs text-gray-400">
                  {new Date(order.createdAt).toLocaleString('uz-UZ')}
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-100 text-green-700">
                {order.status}
              </span>
            </div>

            <div className="space-y-1 mb-3 text-sm text-gray-600">
              {order.items.map((i) => (
                <div key={i.id} className="flex justify-between">
                  <span>{i.title} ×{i.qty}</span>
                  <span>{formatPrice(i.price * i.qty)}</span>
                </div>
              ))}
            </div>

            {order.branch ? (
              <p className="text-xs text-gray-500 mb-3">🏬 Olib ketish: {order.branch.name}, {order.branch.address}</p>
            ) : order.address ? (
              <p className="text-xs text-gray-500 mb-3">🚚 Yetkazib berish: {order.address}</p>
            ) : null}

            <div className="border-t pt-3 flex justify-between font-bold">
              <span>Jami</span>
              <span className="text-primary">{formatPrice(order.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
