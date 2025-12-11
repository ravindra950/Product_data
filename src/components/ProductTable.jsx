import React from 'react';


const ProductTable = ({ products, onEdit }) => {
if (!products.length) return <p>No products</p>;
return (
<table className="table">
<thead>
<tr>
<th>Name</th>
<th>Category</th>
<th>Price</th>
<th>Stock</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{products.map(p => (
<tr key={p.id}>
<td>{p.name}</td>
<td>{p.category}</td>
<td>₹{p.price}</td>
<td>{p.stock}</td>
<td><button className="button" onClick={() => onEdit(p)}>Edit</button></td>
</tr>
))}
</tbody>
</table>
);
};


export default ProductTable;