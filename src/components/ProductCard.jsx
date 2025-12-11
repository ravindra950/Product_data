import React from 'react';


const ProductCard = ({ p, onEdit }) => (
<div className="card">
<h4 style={{ margin:0 }}>{p.name}</h4>
<p style={{ margin:'6px 0' }}>{p.category} • ₹{p.price}</p>
<p style={{ margin:'6px 0' }}>Stock: {p.stock}</p>
<div style={{ marginTop:8 }}>
<button className="button" onClick={() => onEdit(p)}>Edit</button>
</div>
</div>
);


export default ProductCard;