import http from './http'

export const getHouses = (params) => http.get('/houses', { params })
export const getHouse = (id) => http.get(`/houses/${id}`)
export const createReservation = (payload) => http.post('/reservations', payload)
