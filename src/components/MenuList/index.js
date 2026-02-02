import MenuCard from "../MenuCard"

export default function MenuList({ menu, onEdit, onDelete, onToggle }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "16px",
        marginTop: "20px"
      }}
    >
      {menu.map(item => (
        <MenuCard
          key={item._id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}
