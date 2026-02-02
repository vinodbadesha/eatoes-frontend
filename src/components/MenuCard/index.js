export default function MenuCard({ item, onEdit, onDelete, onToggle }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "15px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }}
    >
      <h3>{item.name}</h3>

      <p style={{ color: "#555" }}>{item.category}</p>
      <p><b>₹{item.price}</b></p>

      <span
        style={{
          display: "inline-block",
          padding: "4px 8px",
          borderRadius: "4px",
          fontSize: "12px",
          background: item.isAvailable ? "#d4edda" : "#f8d7da",
          color: item.isAvailable ? "#155724" : "#721c24"
        }}
      >
        {item.isAvailable ? "Available" : "Unavailable"}
      </span>

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => onToggle(item._id)}>
          Toggle
        </button>

        <button
          onClick={() => onEdit(item)}
          style={{ marginLeft: "5px" }}
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(item._id)}
          style={{ marginLeft: "5px", color: "red" }}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
