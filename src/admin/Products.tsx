import { useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "Fresh Carrots", price: 9.0, oldPrice: 10.5 },
    { id: 2, name: "Grilled Chicken", price: 51.96, oldPrice: 63.96 },
  ]);

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h2>Products</h2>
      <button className="btn btn-primary mb-3">+ Add Product</button>
      <div className="row">
        {products.map((p) => (
          <div key={p.id} className="col-md-6 mb-3">
            <div className="card p-3 shadow">
              <h5>{p.name}</h5>
              <p>
                <b>${p.price}</b>{" "}
                <span className="text-decoration-line-through text-muted">
                  ${p.oldPrice}
                </span>
              </p>
              <button className="btn btn-info me-2">Edit</button>
              <button
                onClick={() => handleDelete(p.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
