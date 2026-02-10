const BASE = "http://localhost:3000/dishes"

// Obter todos os pratos
export async function getAll() {
  const r = await fetch(BASE)
  return await r.json()
}

// Obter pratos por categoria
export async function getByCategory(cat) {
  const r = await fetch(`${BASE}?category=${cat}`)
  return await r.json()
}

// Criar prato
export async function createDish(dish) {
  const r = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dish)
  })
  return await r.json()
}

// Remover prato
export async function removeDish(id) {
  await fetch(`${BASE}/${id}`, { method: "DELETE" })
}

// Alternar disponibilidade
export async function toggleDish(id, available) {
  const r = await fetch(`${BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ available })
  })
  return await r.json()
}
