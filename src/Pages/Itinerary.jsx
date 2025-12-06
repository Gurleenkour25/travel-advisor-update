import React from 'react';
import destinations from '../data/destinations';
import ItineraryModal from '../components/ItineraryModal';


export default function Itinerary(){
const [filter, setFilter] = React.useState('all');
const [selected, setSelected] = React.useState(null);


const list = destinations.filter(d => filter === 'all' || (filter === 'solo' && d.soloItinerary && d.soloItinerary.length>0));


return (
<div>
<div className="d-flex justify-content-between align-items-center mb-3">
<div>
<h2>Itineraries</h2>
<p className="text-muted">Day-by-day plans and solo variants.</p>
</div>
<div className="d-flex align-items-center gap-2">
<label className="small mb-0">Show:</label>
<select className="form-select form-select-sm w-auto" value={filter} onChange={e=>setFilter(e.target.value)}>
<option value="all">All</option>
<option value="solo">Solo-friendly</option>
</select>
</div>
</div>


<div className="row g-4">
{list.map(d=> (
<div key={d.id} className="col-md-6 col-lg-4">
<div className="card h-100 shadow-sm">
<img src={d.img} className="card-img-top" alt={d.name} style={{height:180, objectFit:'cover'}} />
<div className="card-body d-flex flex-column">
<div className="d-flex justify-content-between">
<h5 className="card-title">{d.name}</h5>
<div className="text-end small">
<div className="text-muted">Solo?</div>
<div className={`fw-bold ${d.soloItinerary && d.soloItinerary.length>0 ? 'text-success' : 'text-danger'}`}>{d.soloItinerary && d.soloItinerary.length>0 ? 'Yes' : 'No'}</div>
</div>
</div>
<p className="small text-muted">{d.nights} nights · {d.highlights.join(' • ')}</p>


<div className="mt-auto">
<ol className="small">
{(filter==='solo' && d.soloItinerary && d.soloItinerary.length>0 ? d.soloItinerary : d.itinerary).slice(0,3).map(it=> (
<li key={it.day} className="mb-1">Day {it.day}: {it.title}</li>
))}
</ol>
<div className="d-flex gap-2 mt-2">
<button className="btn btn-primary btn-sm flex-fill" onClick={()=>setSelected(d)}>View Full Itinerary</button>
<button className="btn btn-outline-success btn-sm" onClick={()=>window.location.href='/contact'}>Book</button>
</div>
</div>
</div>
</div>
</div>
))}
</div>


<ItineraryModal selected={selected} onClose={()=>setSelected(null)} />
</div>
);
}