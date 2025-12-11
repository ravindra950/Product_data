import React from 'react';


const Pagination = ({ total, page, setPage, perPage = 10 }) => {
const totalPages = Math.max(1, Math.ceil(total / perPage));
const start = (page - 1) * perPage + 1;
const end = Math.min(total, page * perPage);


return (
<div style={{ display:'flex', gap:8, alignItems:'center', marginTop:12 }}>
<button className="button" onClick={() => setPage(1)} disabled={page===1}>First</button>
<button className="button" onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}>Prev</button>
<span>Showing {start}-{end} of {total}</span>
<button className="button" onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages}>Next</button>
<button className="button" onClick={() => setPage(totalPages)} disabled={page===totalPages}>Last</button>
</div>
);
};


export default Pagination;