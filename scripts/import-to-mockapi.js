// db.json'dagi products/categories/branches'ni MockAPI.io project'iga ko'chirish.
// Ishlatish: node scripts/import-to-mockapi.js https://<sizning-id>.mockapi.io/api/v1
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const baseURL = process.argv[2]

if (!baseURL) {
  console.error('Xato: MockAPI base URL kerak.')
  console.error('Masalan: node scripts/import-to-mockapi.js https://684f1a2b.mockapi.io/api/v1')
  process.exit(1)
}

const db = JSON.parse(readFileSync(join(__dirname, '..', 'db.json'), 'utf-8'))

async function importResource(name, items) {
  console.log(`\n${name}: ${items.length} ta yozuv yuborilmoqda...`)
  let ok = 0
  for (const item of items) {
    const { id, ...body } = item // MockAPI o'z id'sini beradi
    const res = await fetch(`${baseURL}/${name}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (res.ok) {
      ok++
    } else {
      console.error(`  ✗ id=${id} yuborilmadi (HTTP ${res.status}). "${name}" resursi MockAPI'da yaratilganini tekshiring.`)
    }
  }
  console.log(`  ✓ ${ok}/${items.length} muvaffaqiyatli`)
}

async function main() {
  await importResource('products', db.products)
  await importResource('categories', db.categories)
  await importResource('branches', db.branches)
  console.log('\nTayyor. Tekshirish uchun brauzerda oching:')
  console.log(`  ${baseURL}/products`)
}

main()
