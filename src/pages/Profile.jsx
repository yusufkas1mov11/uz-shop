import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/authStore'
import { findUser, registerUser } from '../api/endpoints'

const loginSchema = z.object({
  email: z.string().email('To\'g\'ri email kiriting'),
  password: z.string().min(4, 'Kamida 4 belgi'),
})
const registerSchema = loginSchema.extend({
  name: z.string().min(2, 'Ismingizni kiriting'),
})

export default function Profile() {
  const navigate = useNavigate()
  const { user, login, logout } = useAuthStore()
  const [mode, setMode] = useState('login') // login | register

  const schema = mode === 'login' ? loginSchema : registerSchema
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
  })

  // Profil ko'rinishi (kirgan bo'lsa)
  if (user) {
    return (
      <div className="max-w-md mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-card p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center text-3xl font-bold mx-auto mb-4">
            {user.name[0].toUpperCase()}
          </div>
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-gray-500 text-sm mb-6">{user.email}</p>

          <Link to="/orders" className="block w-full py-3 rounded-xl bg-bg font-medium hover:bg-gray-100 transition mb-3">
            Buyurtmalarim
          </Link>
          <Link to="/wishlist" className="block w-full py-3 rounded-xl bg-bg font-medium hover:bg-gray-100 transition mb-3">
            Sevimlilar
          </Link>
          <button
            onClick={() => { logout(); toast('Chiqildi'); }}
            className="w-full py-3 rounded-xl bg-red-50 text-red-600 font-medium hover:bg-red-100 transition"
          >
            Chiqish
          </button>
        </div>
      </div>
    )
  }

  const onSubmit = async (data) => {
    try {
      if (mode === 'register') {
        const existing = await findUser(data.email)
        if (existing.length) return toast.error('Bu email allaqachon ro\'yxatdan o\'tgan')
        const newUser = await registerUser({ name: data.name, email: data.email, password: data.password })
        login({ id: newUser.id, name: newUser.name, email: newUser.email })
        toast.success('Ro\'yxatdan o\'tdingiz!')
      } else {
        const found = await findUser(data.email)
        const match = found.find((u) => u.password === data.password)
        if (!match) return toast.error('Email yoki parol xato')
        login({ id: match.id, name: match.name, email: match.email })
        toast.success('Xush kelibsiz!')
      }
      navigate('/')
    } catch {
      toast.error('Xatolik. json-server ishlayaptimi?')
    }
  }

  const inputCls = 'w-full p-3 rounded-xl bg-bg outline-none focus:ring-2 ring-primary'

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <div className="bg-white rounded-2xl shadow-card p-6">
        {/* Tab */}
        <div className="flex gap-2 mb-6 bg-bg p-1 rounded-xl">
          {['login', 'register'].map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); reset(); }}
              className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition ${
                mode === m ? 'bg-white shadow-sm text-primary' : 'text-gray-500'
              }`}
            >
              {m === 'login' ? 'Kirish' : 'Ro\'yxatdan o\'tish'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mode === 'register' && (
            <div>
              <input {...register('name')} className={inputCls} placeholder="Ism familiya" />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>
          )}
          <div>
            <input {...register('email')} className={inputCls} placeholder="Email" />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <input type="password" {...register('password')} className={inputCls} placeholder="Parol" />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>
          <button type="submit" className="w-full py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition">
            {mode === 'login' ? 'Kirish' : 'Ro\'yxatdan o\'tish'}
          </button>
        </form>
      </div>
    </div>
  )
}
