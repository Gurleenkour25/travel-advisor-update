import React from 'react';
import { Link } from 'react-router-dom';


export default function ItineraryModal({selected, onClose}){
if(!selected) return null;
return (
<div className="modal show d-block" tabIndex="-1" role="dialog" onClick={onClose}>
<div className="modal-dialog modal-lg modal-dialog-centered" role="document" onClick={e=>e.stopPropagation()}>
<div className="modal-content">
<div className="modal-header">
<h5 className="modal-title">{selected.name} — Full Itinerary</h5>
<button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
</div>
<div className="modal-body">
<div className="row">
<div className="col-md-6">
<h6>Recommended Order</h6>
<ol>
{selected.itinerary.map(it=> (
<li key={it.day} className="mb-2">
<div className="fw-semibold">Day {it.day} — {it.title}</div>
<div className="small text-muted">{it.places.join(' · ')}</div>
</li>
))}
</ol>
</div>
<div className="col-md-6">
<h6>Solo Variant</h6>
{selected.soloItinerary && selected.soloItinerary.length>0 ? (
<ol>
{selected.soloItinerary.map(it=> (
<li key={it.day} className="mb-2">
<div className="fw-semibold">Day {it.day} — {it.title}</div>
<div className="small text-muted">{it.places.join(' · ')}</div>
</li>
))}
</ol>
) : (
<p className="text-muted">No solo-specific plan available — customize as needed.</p>
)}
<div className="mt-3">
<Link to="/contact" className="btn btn-success">Book This Itinerary</Link>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
);
}