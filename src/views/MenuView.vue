<template>
  <div class="menu-page">
    <h1>Menu do Restaurante</h1>

    <button @click="goNew">Novo Prato</button>

    <!-- Filtro extra -->
    <label>
      <input type="checkbox" v-model="store.showOnlyAvailable">
      Mostrar apenas disponíveis
    </label>

    <!-- Tabs de categoria -->
    <div class="categories">
      <button
        v-for="c in categories"
        :key="c.value"
        :class="{ active: store.activeCategory === c.value }"
        @click="store.loadByCategory(c.value)"
      >
        {{ c.label }}
      </button>
    </div>

    <!-- Listagem -->
    <div class="dishes-list">
      <div
        v-for="dish in store.filtered"
        :key="dish.id"
        class="dish-card"
        :class="{ off: !dish.available }"
      >
        <img :src="dish.imageUrl" width="120">

        <h3>{{ dish.name }}</h3>
        <p>{{ short(dish.description) }}</p>
        <p><strong>{{ dish.price }} €</strong></p>

        <button @click="store.toggle(dish)">
          {{ dish.available ? "Indisponibilizar" : "Disponibilizar" }}
        </button>

        <button @click="store.remove(dish.id)">Eliminar</button>
      </div>
    </div>
  </div>
</template>

<script>
import { useMenuStore } from "../stores/menu"
import { useRouter } from "vue-router"

export default {
  name: "MenuView",

  data() {
    return {
      categories: [
        { value: "all", label: "Todos" },
        { value: "starters", label: "Entradas" },
        { value: "mains", label: "Pratos Principais" },
        { value: "desserts", label: "Sobremesas" },
        { value: "drinks", label: "Bebidas" }
      ]
    }
  },

  setup() {
    const store = useMenuStore()
    const router = useRouter()

    store.loadAll()

    return { store, router }
  },

  methods: {
    goNew() {
      this.router.push("/new")
    },

    short(text) {
      return text.length > 60 ? text.slice(0, 60) + "..." : text
    }
  }
}
</script>

<style>
.active {
  background: #333;
  color: white;
}

.off {
  opacity: 0.5;
}
</style>
