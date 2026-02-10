import { defineStore } from "pinia"
import { getAll, getByCategory, createDish, removeDish, toggleDish } from "../api"

export const useMenuStore = defineStore("menu", {

  // -------------------------
  // STATE
  // -------------------------
  state: () => ({
    dishes: [],
    activeCategory: localStorage.getItem("cat") || "all",
    showOnlyAvailable: false
  }),

  // -------------------------
  // GETTERS
  // -------------------------
  getters: {
    filtered(state) {
      let list = state.dishes

      if (state.activeCategory !== "all") {
        list = list.filter(d => d.category === state.activeCategory)
      }

      if (state.showOnlyAvailable) {
        list = list.filter(d => d.available)
      }

      return list
    }
  },

  // -------------------------
  // ACTIONS
  // -------------------------
  actions: {
    async loadAll() {
      this.dishes = await getAll()
    },

    async loadByCategory(cat) {
      this.activeCategory = cat
      localStorage.setItem("cat", cat)   // ← Persistência (Exercício 6)
      this.dishes = cat === "all"
        ? await getAll()
        : await getByCategory(cat)
    },

    async create(dish) {
      const created = await createDish(dish)
      this.dishes.push(created)
    },

    async remove(id) {
      await removeDish(id)
      this.dishes = this.dishes.filter(d => d.id !== id)
    },

    async toggle(dish) {
      const updated = await toggleDish(dish.id, !dish.available)
      const i = this.dishes.findIndex(d => d.id === dish.id)
      this.dishes[i] = updated
    }
  }
})
