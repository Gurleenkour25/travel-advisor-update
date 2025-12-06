import React from 'react';


export default function Contact(){
return (
<div className="card p-4 shadow-sm mx-auto" style={{maxWidth:820}}>
<h2>Contact Us</h2>
<p className="text-muted">We'd love to plan a trip for you. Hit us up!</p>


<div className="row">
<div className="col-md-6">
<h6>Email</h6>
<p>hello@travelgenz.example</p>


<h6>Phone</h6>
<p>+91 98765 43210</p>


<h6>Location</h6>
<p>123, baramulla,kashmir

</p>


<h6>Other</h6>
<p className="small">WhatsApp: +91 91234 56789<br/>Instagram: @travelgenz</p>
</div>


<div className="col-md-6">
<form>
<div className="mb-2">
<input className="form-control" placeholder="Your name" />
</div>
<div className="mb-2">
<input className="form-control" placeholder="Email or phone" />
</div>
<div className="mb-2">
<textarea className="form-control" rows={4} placeholder="Tell us what you want"></textarea>
</div>
<div className="d-grid">
<button className="btn btn-primary">Send</button>
</div>
</form>
</div>
</div>
</div>
);
}