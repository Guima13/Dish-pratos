<template>
  <div class="new-page">
    <h1>Novo Prato</h1>

    <form @submit.prevent="submit">
      <label>Nome:</label>
      <input v-model="form.name" required>

      <label>Descrição:</label>
      <textarea v-model="form.description" required></textarea>

      <label>Preço (€):</label>
      <input type="number" v-model.number="form.price" required>

      <label>Categoria:</label>
      <select v-model="form.category" required>
        <option value="starters">Entradas</option>
        <option value="mains">Pratos Principais</option>
        <option value="desserts">Sobremesas</option>
        <option value="drinks">Bebidas</option>
      </select>

      <label>Imagem (URL):</label>
      <input v-model="form.imageUrl" required>

      <button type="submit">Criar</button>
    </form>
  </div>
</template>

<script>
import { useMenuStore } from "../stores/menu"
import { useRouter } from "vue-router"

export default {
  name: "NewDishView",

  data() {
    return {
      form: {
        name: "",
        description: "",
        price: 0,
        category: "starters",
        imageUrl: "",
        available: true
      }
    }
  },

  setup() {
    const store = useMenuStore()
    const router = useRouter()
    return { store, router }
  },

  methods: {
    async submit() {
      await this.store.create(this.form)
      this.router.push("/")
    }
  }
}
</script>


<style>
form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 400px;
}
</style>
