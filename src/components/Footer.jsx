import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-1 mb-3">
            <span className="text-xl font-extrabold text-primary">Uz</span>
            <span className="text-xl font-extrabold">Shop</span>
          </div>
          <p className="text-gray-500 leading-relaxed">
            O'zbekistondagi qulay onlayn bozor. Ishonchli sotuvchilar, tez yetkazib berish.
          </p>
        </div>

        <FooterCol title="Xaridorlarga">
          <Link to="/">Yetkazib berish</Link>
          <Link to="/">To'lov usullari</Link>
          <Link to="/">Qaytarish</Link>
        </FooterCol>

        <FooterCol title="Kompaniya">
          <Link to="/">Biz haqimizda</Link>
          <Link to="/">Vakansiyalar</Link>
          <Link to="/">Bog'lanish</Link>
        </FooterCol>

        <FooterCol title="Ijtimoiy tarmoqlar">
          <a href="#">Telegram</a>
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
        </FooterCol>
      </div>
      <div className="border-t py-4 text-center text-xs text-gray-400">
        © 2026 UzShop. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  )
}

function FooterCol({ title, children }) {
  return (
    <div>
      <h4 className="font-semibold mb-3">{title}</h4>
      <div className="flex flex-col gap-2 text-gray-500 [&>a]:hover:text-primary [&>a]:transition">
        {children}
      </div>
    </div>
  )
}
