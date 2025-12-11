import React, { useEffect, useMemo, useState } from 'react';
import ProductForm from './components/ProductForm'
import ProductGrid from './components/ProductGrid'
import productsData from './data/products.json';
import ProductTable from './components/ProductTable'
import ViewToggle from './components/ViewToggle'
import Pagination from './components/Pagination'
const App = () => {

  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [view, setView] = useState("table");

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 500);
    return () => clearTimeout(t);
  }, [search]);

  // Load initial data
  useEffect(() => {
    setProducts(productsData.map(p => ({ ...p })));
  }, []);

  // Filter
  const filtered = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    if (!q) return products;
    return products.filter(p =>
      p.name.toLowerCase().includes(q)
    );
  }, [products, debounced]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return filtered.slice(start, start + PER_PAGE);
  }, [filtered, page]);

  // Save (Add/Edit)
  const handleSave = (product) => {
    setProducts(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) return prev.map(p => p.id === product.id ? product : p);
      return [product, ...prev];
    });
    setEditing(null);
  };

  const handleEdit = (p) => { 
    setEditing(p); 
    window.scrollTo({ top: 0, behavior: "smooth" }); 
  };

  const handleCancel = () => setEditing(null);



  return (
    <div className="container">
      <h1 style={{ margin: 0 }}>Product </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 2fr',
        gap: 16,
        marginTop: 16
      }}>

        <div>
          <ProductForm 
            onSave={handleSave} 
            editing={editing} 
            onCancel={handleCancel} 
          />
        </div>

        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12
          }}>
            <input
              className="input"
              placeholder="Search by product name..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />

            <ViewToggle view={view} setView={setView} />
          </div>

          {view === 'table' ? (
            <ProductTable products={paginated} onEdit={handleEdit} />
          ) : (
            <ProductGrid products={paginated} onEdit={handleEdit} />
          )}

          <Pagination
            total={filtered.length}
            page={page}
            setPage={setPage}
            perPage={PER_PAGE}
          />
        </div>

      </div>
    </div>
  );
};

export default App;
