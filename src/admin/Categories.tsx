import { useState } from "react";

export default function Categories() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Vegetables" },
    { id: 2, name: "Meat" },
    { id: 3, name: "Beverages" },
  ]);

  const handleDelete = (id: number) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  return (
    <div>
      <h2>Categories</h2>
      <button className="btn btn-primary mb-3">+ Add Category</button>
      <ul className="list-group">
        {categories.map((c) => (
          <li
            key={c.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {c.name}
            <div>
              <button className="btn btn-sm btn-info me-2">Edit</button>
              <button
                onClick={() => handleDelete(c.id)}
                className="btn btn-sm btn-danger"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
