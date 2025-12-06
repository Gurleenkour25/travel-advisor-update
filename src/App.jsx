import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './Pages/Home.jsx';
import Main from './Pages/Main.jsx';
import Itinerary from './Pages/Itinerary.jsx';
import About from './Pages/About.jsx';
import Contact from './Pages/Contact.jsx';


function App(){
return (
<Router>
<div className="d-flex flex-column min-vh-100 bg-light">
<NavBar />
<main className="container my-4 flex-grow-1">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/main" element={<Main/>} />
<Route path="/itinerary" element={<Itinerary/>} />
<Route path="/about" element={<About/>} />
<Route path="/contact" element={<Contact/>} />
</Routes>
</main>
<Footer />
</div>
</Router>
);
}


export default App;