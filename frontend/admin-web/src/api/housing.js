import http from './http'

export const fetchHouses = (params) => http.get('/houses', { params })
export const createHouse = (payload) => http.post('/admin/houses', payload)
export const changeStatus = (id, status) => http.put(`/admin/houses/${id}/status`, null, { params: { status } })
