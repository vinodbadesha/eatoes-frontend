export default function Filters({ setCategory, setAvailable }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <select onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option>Appetizer</option>
        <option>Main Course</option>
        <option>Dessert</option>
        <option>Beverage</option>
      </select>

      <select onChange={e => setAvailable(e.target.value)}>
        <option value="">All</option>
        <option value="true">Available</option>
        <option value="false">Unavailable</option>
      </select>
    </div>
  )
}
