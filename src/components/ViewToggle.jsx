

const ViewToggle = ({ view, setView }) => (
<div style={{ display:'flex', gap:8 }}>
<button className="button" onClick={() => setView('list')} style={{ background: view==='list' ? '#e2e8f0' : '#ffffff' }}>Table</button>
<button className="button" onClick={() => setView('grid')} style={{ background: view==='grid' ? '#e2e8f0' : '#ffffff' }}>Grid</button>
</div>
);


export default ViewToggle;