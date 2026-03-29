import { defineStore } from 'pinia'
import { fetchHouses } from '../api/housing'

export const useHousingStore = defineStore('housing', {
  state: () => ({
    houses: [],
    loading: false
  }),
  actions: {
    async loadHouses(params = {}) {
      this.loading = true
      try {
        const { data } = await fetchHouses(params)
        this.houses = data
      } finally {
        this.loading = false
      }
    }
  }
})
