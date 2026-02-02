import { useEffect, useState } from "react"
import { getOrders, updateOrderStatus } from "../services/api"
import OrderList from "../components/OrderList"

export default function OrdersDashboard() {
  const [orders, setOrders] = useState([])
  const [status, setStatus] = useState("")
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    getOrders(status, page).then(data => {
      setOrders(data.orders)
      setTotal(data.total)
    })
  }, [status, page])

  const handleStatusUpdate = async (id, newStatus) => {
    const updated = await updateOrderStatus(id, newStatus)
    setOrders(prev =>
      prev.map(o => (o._id === id ? updated : o))
    )
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Orders Dashboard</h2>

      {/* Filter */}
      <select onChange={e => setStatus(e.target.value)}>
        <option value="">All Orders</option>
        <option>Pending</option>
        <option>Preparing</option>
        <option>Ready</option>
        <option>Delivered</option>
        <option>Cancelled</option>
      </select>

      <OrderList
        orders={orders}
        onStatusChange={handleStatusUpdate}
      />

      {/* Pagination */}
      <div style={{ marginTop: 20 }}>
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>Page {page}</span>

        <button
          disabled={page * 5 >= total}
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}
