import { useEffect, useState } from "react"
import useDebounce from "../hooks/useDebounce"
import {
  getMenu,
  searchMenu,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  toggleAvailability
} from "../services/api"

import MenuList from "../components/MenuList"
import Filters from "../components/Filters"
import MenuForm from "../components/MenuForm"

export default function MenuManagement() {
  const [menu, setMenu] = useState([])
  const [searchText, setSearchText] = useState("")
  const [category, setCategory] = useState("")
  const [available, setAvailable] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const debouncedSearch = useDebounce(searchText, 300)

  // 🔁 Fetch menu items
  useEffect(() => {
    fetchMenu()
  }, [debouncedSearch, category, available])

  const fetchMenu = async () => {
    try {
      setLoading(true)
      setError("")

      // 🔍 SEARCH MODE
      if (debouncedSearch.trim() !== "") {
        const safeQuery = debouncedSearch.trim()
        const result = await searchMenu(safeQuery)
        setMenu(result)
        return
      }

      // 📂 FILTER MODE
      let query = "?"
      if (category) query += `category=${category}&`
      if (available) query += `isAvailable=${available}&`

      const result = await getMenu(query)
      setMenu(result)
    } catch (err) {
      setError("Failed to load menu items")
    } finally {
      setLoading(false)
    }
  }

  // ➕ Add menu item
  const handleAdd = async (data) => {
    const newItem = await createMenuItem(data)
    setMenu(prev => [...prev, newItem])
    setShowForm(false)
  }

  // ✏️ Edit menu item
  const handleEdit = async (data) => {
    const updated = await updateMenuItem(editingItem._id, data)
    setMenu(prev =>
      prev.map(item =>
        item._id === updated._id ? updated : item
      )
    )
    setEditingItem(null)
  }

  // 🗑 Delete menu item
  const handleDelete = async (id) => {
    await deleteMenuItem(id)
    setMenu(prev => prev.filter(item => item._id !== id))
  }

  // 🔁 Toggle availability (optimistic UI)
  const handleToggleAvailability = async (id) => {
    setMenu(prev =>
      prev.map(item =>
        item._id === id
          ? { ...item, isAvailable: !item.isAvailable }
          : item
      )
    )

    try {
      await toggleAvailability(id)
    } catch (err) {
      alert("Failed to update availability")
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Menu Management</h2>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search menu..."
        value={searchText}
        onChange={e => setSearchText(e.target.value)}
        style={{ marginBottom: 10, width: "100%", padding: 8 }}
      />

      {/* 🎯 Filters */}
      <Filters
        setCategory={setCategory}
        setAvailable={setAvailable}
      />

      {/* ➕ Add button */}
      <button onClick={() => setShowForm(true)}>
        Add Menu Item
      </button>

      {/* ⏳ Loading */}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* 📝 Add Form */}
      {showForm && (
        <MenuForm
          onSubmit={handleAdd}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* ✏️ Edit Form */}
      {editingItem && (
        <MenuForm
          initialData={editingItem}
          onSubmit={handleEdit}
          onClose={() => setEditingItem(null)}
        />
      )}

      {/* 📋 Menu List */}
      {!loading && (
        <MenuList
          menu={menu}
          onEdit={setEditingItem}
          onDelete={handleDelete}
          onToggle={handleToggleAvailability}
        />
      )}
    </div>
  )
}
