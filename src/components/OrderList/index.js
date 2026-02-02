import OrderCard from "../OrderCard"

export default function OrderList({ orders, onStatusChange }) {
  return (
    <div style={{ marginTop: 20 }}>
      {orders.map(order => (
        <OrderCard
          key={order._id}
          order={order}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  )
}
