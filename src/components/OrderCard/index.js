import { useState } from "react"

export default function OrderCard({ order, onStatusChange }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      style={{
        background: "#fff",
        padding: 15,
        marginBottom: 10,
        borderRadius: 6,
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <h4>{order.orderNumber}</h4>
          <p>Customer: {order.customerName}</p>
        </div>

        <span
          style={{
            padding: "4px 8px",
            borderRadius: 4,
            background: "#eee"
          }}
        >
          {order.status}
        </span>
      </div>

      {/* Status update */}
      <select
        value={order.status}
        onChange={e => onStatusChange(order._id, e.target.value)}
      >
        <option>Pending</option>
        <option>Preparing</option>
        <option>Ready</option>
        <option>Delivered</option>
        <option>Cancelled</option>
      </select>

      {/* Expand */}
      <button onClick={() => setExpanded(!expanded)}>
        {expanded ? "Hide Details" : "View Details"}
      </button>

      {expanded && (
        <div style={{ marginTop: 10 }}>
          <p><b>Table:</b> {order.tableNumber}</p>
          <p><b>Total:</b> ₹{order.totalAmount}</p>

          <ul>
            {order.items.map((item, index) => (
              <li key={index}>
                {item.menuItem} × {item.quantity}
                {console.log(item.menuItem)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
