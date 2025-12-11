import React, { useEffect, useRef, useState } from "react";

const ProductForm = ({ onSave, editing, onCancel }) => {
  const nameRef = useRef();
  const priceRef = useRef();
  const categoryRef = useRef();
  const stockRef = useRef();
  const descRef = useRef();

  const [errors, setErrors] = useState({});

  // Fill form when editing
  useEffect(() => {
    if (editing) {
      nameRef.current.value = editing.name;
      priceRef.current.value = editing.price;
      categoryRef.current.value = editing.category;
      stockRef.current.value = editing.stock;
      descRef.current.value = editing.description || "";
    } else {
      nameRef.current.value = "";
      priceRef.current.value = "";
      categoryRef.current.value = "";
      stockRef.current.value = "";
      descRef.current.value = "";
    }
  }, [editing]);

  // Validate
  const validate = () => {
    const err = {};

    if (!nameRef.current.value.trim()) err.name = "Name is required";
    if (!priceRef.current.value) err.price = "Price is required";
    if (!categoryRef.current.value.trim()) err.category = "Category is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const product = {
      id: editing?.id ?? Date.now(),
      name: nameRef.current.value.trim(),
      price: Number(priceRef.current.value),
      category: categoryRef.current.value.trim(),
      stock: Number(stockRef.current.value || 0),
      description: descRef.current.value.trim(),
      createdAt: editing?.createdAt ?? new Date().toISOString(),
      isActive: editing?.isActive ?? true,
    };

    onSave(product);

    if (!editing) {
      nameRef.current.value = "";
      priceRef.current.value = "";
      categoryRef.current.value = "";
      stockRef.current.value = "";
      descRef.current.value = "";
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>{editing ? "Edit Product" : "Add Product"}</h3>

      <div style={{ marginTop: 8 }}>
        <input ref={nameRef} className="input" placeholder="Name" />
        {errors.name && (
          <p style={{ color: "#b91c1c", margin: 6 }}>{errors.name}</p>
        )}
      </div>

      <div style={{ marginTop: 8 }}>
        <input ref={priceRef} type="number" className="input" placeholder="Price" />
        {errors.price && (
          <p style={{ color: "#b91c1c", margin: 6 }}>{errors.price}</p>
        )}
      </div>

      <div style={{ marginTop: 8 }}>
        <input ref={categoryRef} className="input" placeholder="Category" />
        {errors.category && (
          <p style={{ color: "#b91c1c", margin: 6 }}>{errors.category}</p>
        )}
      </div>

      <div style={{ marginTop: 8 }}>
        <input ref={stockRef} type="number" className="input" placeholder="Stock" />
      </div>

      <div style={{ marginTop: 8 }}>
        <textarea ref={descRef} className="input" placeholder="Description (optional)" />
      </div>

      <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
        <button type="submit" className="button" style={{ background: "#2563eb", color: "#fff" }}>
          {editing ? "Update" : "Add"}
        </button>

        {editing && (
          <button type="button" className="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ProductForm;
