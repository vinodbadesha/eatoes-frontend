const BASE_URL = "https://eatoes-server-50xv.onrender.com"

export const getMenu = (params = "") =>
  fetch(`${BASE_URL}/menu${params}`).then(res => res.json())

export const searchMenu = (query) =>
  fetch(`${BASE_URL}/menu/search?q=${query}`).then(res => res.json())

export const toggleAvailability = (id) =>
  fetch(`${BASE_URL}/menu/${id}/availability`, { method: "PATCH" })
    .then(res => res.json())


    export const createMenuItem = (data) =>
  fetch(`${BASE_URL}/menu`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(res => res.json())

export const updateMenuItem = (id, data) =>
  fetch(`${BASE_URL}/menu/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(res => res.json())

export const deleteMenuItem = (id) =>
  fetch(`${BASE_URL}/menu/${id}`, {
    method: "DELETE"
  }).then(res => res.json())


export const getOrders = (status = "", page = 1) =>
  fetch(`${BASE_URL}/orders?status=${status}&page=${page}`)
    .then(res => res.json())

export const updateOrderStatus = (id, status) =>
  fetch(`${BASE_URL}/orders/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  }).then(res => res.json())
