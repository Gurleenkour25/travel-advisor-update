import React from 'react';
import destinations from '../data/destinations';


export default function About(){
const [i, setI] = React.useState(0);
React.useEffect(()=>{
const t = setInterval(()=> setI(x=> (x+1)%destinations.length), 3000);
return ()=> clearInterval(t);
},[]);


return (
<div>
<h2>About Us & Memories</h2>
<p className="text-muted">Snapshots from trips — click thumbnails to open.</p>


<div className="card mb-3 shadow-sm">
<div style={{height:420, backgroundImage:`url(${destinations[i].img})`, backgroundSize:'cover', backgroundPosition:'center'}}></div>
<div className="card-body">
<h5 className="card-title">{destinations[i].name}</h5>
<p className="card-text small text-muted">{destinations[i].highlights.join(', ')}</p>
</div>
</div>


<div className="row g-2">
{destinations.slice(0,8).map((d,idx)=> (
<div key={d.id} className="col-6 col-sm-3">
<img src={d.img} alt={d.name} className="img-fluid rounded" style={{height:120, objectFit:'cover', width:'100%'}} onClick={()=>setI(idx)} />
</div>
))}
</div>
</div>
);
}