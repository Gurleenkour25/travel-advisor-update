import React from 'react';
import destinations from '../data/destinations';


export default function HeroCarousel(){
return (
<div id="heroCarousel" className="carousel slide rounded-3 overflow-hidden shadow-sm" data-bs-ride="carousel">
<div className="carousel-inner">
{destinations.map((d, idx) => (
<div key={d.id} className={`carousel-item ${idx===0? 'active':''}`}>
<div style={{height: '420px', backgroundImage:`url(${d.img})`, backgroundSize:'cover', backgroundPosition:'center'}} className="d-flex align-items-end">
<div className="bg-white bg-opacity-75 m-4 p-3 rounded">
<h3 className="mb-1">{d.name}</h3>
<p className="small text-muted mb-2">{d.nights} nights · {d.highlights.slice(0,2).join(', ')}</p>
<a href="/main" className="btn btn-primary btn-sm">Explore Packages</a>
</div>
</div>
</div>
))}
</div>
<button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
<span className="carousel-control-prev-icon" aria-hidden="true"></span>
</button>
<button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
<span className="carousel-control-next-icon" aria-hidden="true"></span>
</button>
</div>
);
}