import { defineStore } from 'pinia'
import { getHouses } from '../api/housing'

export const useHousingStore = defineStore('miniHousing', {
  state: () => ({ houses: [] }),
  actions: {
    async load(params = {}) {
      const { data } = await getHouses(params)
      this.houses = data
    }
  }
})
