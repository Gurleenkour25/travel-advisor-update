import React from 'react';
import { Link } from 'react-router-dom';


export default function NavBar(){
return (
<nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
<div className="container">
<Link className="navbar-brand fw-bold" to="/">✈️ TravelGenZ</Link>
<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
<span className="navbar-toggler-icon"></span>
</button>
<div className="collapse navbar-collapse" id="navMenu">
<ul className="navbar-nav ms-auto mb-2 mb-lg-0">
<li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
<li className="nav-item"><Link className="nav-link" to="/main">Main</Link></li>
<li className="nav-item"><Link className="nav-link" to="/itinerary">Itinerary</Link></li>
<li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
<li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
</ul>
</div>
</div>
</nav>
);
}