import React from 'react';
import { Link, useNavigate } from 'react-router-dom';


export default function DestinationCard({d}){
const navigate = useNavigate();
return (
<div className="card h-100 shadow-sm fade-in">
<img src={d.img} className="card-img-top" alt={d.name} style={{height:200, objectFit:'cover'}} />
<div className="card-body d-flex flex-column">
<div className="d-flex justify-content-between">
<h5 className="card-title">{d.name}</h5>
<div className="text-end small">
<div className="text-muted">Solo?</div>
<div className={`fw-bold ${d.soloItinerary && d.soloItinerary.length>0 ? 'text-success' : 'text-danger'}`}>{d.soloItinerary && d.soloItinerary.length>0 ? 'Yes' : 'No'}</div>
</div>
</div>
<p className="small text-muted">{d.nights} nights · {d.highlights.join(' • ')}</p>


<ul className="small mt-2">
{d.services.map((s,i)=> <li key={i}>• {s}</li>)}
</ul>


<div className="mt-auto d-flex gap-2">
<button onClick={()=>navigate('/contact')} className="btn btn-success btn-sm flex-fill">Book Now</button>
<Link to="/itinerary" className="btn btn-outline-secondary btn-sm">Itinerary</Link>
</div>
</div>
</div>
);
}