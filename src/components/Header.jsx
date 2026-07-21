import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCartStore } from '../store/cartStore'
import { useWishlistStore } from '../store/wishlistStore'
import { useAuthStore } from '../store/authStore'

export default function Header() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const cartCount = useCartStore((s) => s.totalItems())
  const wishCount = useWishlistStore((s) => s.items.length)
  const user = useAuthStore((s) => s.user)

  const onSearch = (e) => {
    e.preventDefault()
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1 shrink-0">
          <span className="text-2xl font-extrabold text-primary">Uz</span>
          <span className="text-2xl font-extrabold text-gray-900">Shop</span>
        </Link>

        {/* Qidiruv */}
        <form onSubmit={onSearch} className="flex-1 max-w-2xl">
          <div className="relative">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Mahsulot qidirish..."
              className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-bg border border-transparent focus:border-primary focus:bg-white outline-none transition"
            />
            <button
              type="submit"
              aria-label="Qidirish"
              className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-primary"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          </div>
        </form>

        {/* Aksiyalar */}
        <nav className="flex items-center gap-2 sm:gap-4 shrink-0">
          <IconLink to="/wishlist" label="Sevimlilar" count={wishCount}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
          </IconLink>

          <IconLink to="/cart" label="Savat" count={cartCount}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
            </svg>
          </IconLink>

          <Link
            to="/profile"
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-bg transition text-sm font-medium"
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 12 0v1" />
            </svg>
            {user ? user.name.split(' ')[0] : 'Kirish'}
          </Link>
        </nav>
      </div>
    </header>
  )
}

function IconLink({ to, label, count, children }) {
  return (
    <Link to={to} aria-label={label} className="relative p-2 rounded-xl hover:bg-bg transition text-gray-700">
      {children}
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  )
}
