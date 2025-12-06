import React from 'react';
import destinations from '../data/destinations';
import DestinationCard from '../components/DestinationCard';


export default function Main(){
return (
<div>
<div className="d-flex justify-content-between align-items-start mb-3">
<div>
<h2>Our Destinations</h2>
<p className="text-muted">10 curated Indian packages.</p>
</div>
<div>
<a href="/contact" className="btn btn-primary">Contact Us</a>
</div>
</div>


<div className="row g-4">
{destinations.map(d => (
<div key={d.id} className="col-md-6 col-lg-4">
<DestinationCard d={d} />
</div>
))}
</div>
</div>
);
}