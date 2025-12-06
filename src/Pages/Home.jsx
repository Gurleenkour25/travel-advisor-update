import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import destinations from '../data/destinations';
import { Link } from 'react-router-dom';
import DestinationCard from '../components/DestinationCard';


export default function Home(){
return (
<div>
<HeroCarousel />


<div className="mt-4">
<h4>Quick Picks</h4>
<p className="text-muted">Curated packages for Gen-Z vibes.</p>
<div className="row g-3">
{destinations.slice(0,3).map(d => (
<div key={d.id} className="col-md-4">
<div className="card h-100 shadow-sm">
<img src={d.img} className="card-img-top" alt={d.name} style={{height:150, objectFit:'cover'}} />
<div className="card-body">
<h5 className="card-title">{d.name}</h5>
<p className="card-text small text-muted">{d.nights} nights · {d.services.join(', ')}</p>
<div className="d-flex gap-2">
<Link to="/main" className="btn btn-sm btn-outline-primary">View</Link>
<Link to="/itinerary" className="btn btn-sm btn-outline-secondary">Itinerary</Link>
</div>
</div>
</div>
</div>
))}
</div>
</div>
</div>
);
}