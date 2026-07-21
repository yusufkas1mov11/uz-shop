import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import { createOrder, getBranches } from '../api/endpoints'
import { useFetch } from '../hooks/useFetch'
import { formatPrice } from '../utils/format'
import EmptyState from '../components/EmptyState'
import { useState } from 'react'

const schema = z
  .object({
    name: z.string().min(2, 'Ismingizni kiriting'),
    phone: z.string().regex(/^\+?998\d{9}$/, 'Telefon: +998XXXXXXXXX'),
    deliveryType: z.enum(['delivery', 'pickup']),
    address: z.string().optional(),
    branchId: z.string().optional(),
    payment: z.enum(['cash', 'card', 'installment']),
  })
  .superRefine((data, ctx) => {
    if (data.deliveryType === 'delivery' && (!data.address || data.address.length < 5)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "To'liq manzil kiriting", path: ['address'] })
    }
    if (data.deliveryType === 'pickup' && !data.branchId) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Filialni tanlang', path: ['branchId'] })
    }
  })

export default function Checkout() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const { items, totalPrice, clearCart } = useCartStore()
  const user = useAuthStore((s) => s.user)
  const { data: branches } = useFetch(() => getBranches(), [])

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: user?.name || '', payment: 'cash', deliveryType: 'delivery' },
  })
  const deliveryType = watch('deliveryType')

  if (items.length === 0) {
    return <EmptyState icon="🛒" title="Savat bo'sh" text="Buyurtma berish uchun mahsulot qo'shing." action={{ to: '/', label: 'Bosh sahifa' }} />
  }

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      const branch = data.deliveryType === 'pickup'
        ? branches?.find((b) => String(b.id) === data.branchId)
        : null

      await createOrder({
        ...data,
        address: data.deliveryType === 'delivery' ? data.address : null,
        branch: branch ? { id: branch.id, name: branch.name, address: branch.address } : null,
        userId: user?.id || 'guest',
        items: items.map((i) => ({ id: i.id, title: i.title, price: i.price, qty: i.qty })),
        total: totalPrice(),
        status: 'Qabul qilindi',
        createdAt: new Date().toISOString(),
      })
      clearCart()
      toast.success('Buyurtma qabul qilindi!')
      navigate('/orders')
    } catch {
      toast.error('Xatolik. json-server ishlayaptimi?')
    } finally {
      setSubmitting(false)
    }
  }

  const inputCls = 'w-full p-3 rounded-xl bg-bg outline-none focus:ring-2 ring-primary'

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">Buyurtmani rasmiylashtirish</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-2xl shadow-card p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5">Ism familiya</label>
            <input {...register('name')} className={inputCls} placeholder="Alisher Karimov" />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5">Telefon raqam</label>
            <input {...register('phone')} className={inputCls} placeholder="+998901234567" />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Yetkazib berish turi</label>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {[
                { v: 'delivery', l: '🚚 Uyga yetkazib berish' },
                { v: 'pickup', l: '🏬 Filialdan olib ketish' },
              ].map((o) => (
                <label
                  key={o.v}
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl cursor-pointer text-sm font-medium border-2 transition ${
                    deliveryType === o.v ? 'border-primary bg-primary/5 text-primary' : 'border-transparent bg-bg text-gray-600'
                  }`}
                >
                  <input type="radio" value={o.v} {...register('deliveryType')} className="hidden" />
                  {o.l}
                </label>
              ))}
            </div>

            {deliveryType === 'delivery' ? (
              <div>
                <textarea {...register('address')} rows={3} className={inputCls} placeholder="Toshkent sh., Chilonzor t., 12-kvartal..." />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
              </div>
            ) : (
              <div className="space-y-2">
                {(branches || []).map((b) => (
                  <label key={b.id} className="flex items-start gap-3 p-3 rounded-xl bg-bg cursor-pointer hover:bg-gray-100">
                    <input type="radio" value={b.id} {...register('branchId')} className="accent-primary mt-1" />
                    <span>
                      <span className="block text-sm font-semibold">{b.name}</span>
                      <span className="block text-xs text-gray-500">{b.address}</span>
                    </span>
                  </label>
                ))}
                {errors.branchId && <p className="text-red-500 text-xs mt-1">{errors.branchId.message}</p>}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">To'lov usuli</label>
            <div className="space-y-2">
              {[
                { v: 'cash', l: 'Naqd pul (yetkazib berilganda)' },
                { v: 'card', l: 'Karta orqali (Uzcard / Humo)' },
                { v: 'installment', l: 'Muddatli to\'lov (rassrochka)' },
              ].map((o) => (
                <label key={o.v} className="flex items-center gap-3 p-3 rounded-xl bg-bg cursor-pointer hover:bg-gray-100">
                  <input type="radio" value={o.v} {...register('payment')} className="accent-primary" />
                  <span className="text-sm">{o.l}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Xulosa */}
        <div className="bg-white rounded-2xl shadow-card p-5 h-fit">
          <h3 className="font-bold mb-4">Buyurtmangiz</h3>
          <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
            {items.map((i) => (
              <div key={i.id} className="flex justify-between text-sm">
                <span className="text-gray-600 line-clamp-1 flex-1">{i.title} ×{i.qty}</span>
                <span className="font-medium ml-2">{formatPrice(i.price * i.qty)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 flex justify-between font-bold text-lg mb-4">
            <span>Jami</span>
            <span className="text-primary">{formatPrice(totalPrice())}</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition disabled:opacity-50"
          >
            {submitting ? 'Yuborilmoqda...' : 'Buyurtma berish'}
          </button>
        </div>
      </form>
    </div>
  )
}
