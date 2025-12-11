import React from 'react';
import ProductCard from './ProductCard';


const ProductGrid = ({ products, onEdit }) => {
if (!products.length) return <p>No products</p>;
return (
<div className="grid">
{products.map(p => <ProductCard key={p.id} p={p} onEdit={onEdit} />)}
</div>
);
};


export default ProductGrid;