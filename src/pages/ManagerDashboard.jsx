import React,{useMemo,useState} from 'react';
import {Users,ClipboardCheck,LogOut,Sparkles,Save,RefreshCw} from 'lucide-react';
import {employees} from '../data/users';
import {saveReview,generateAI} from '../lib';
const monthNow=()=>new Date().toISOString().slice(0,7);
export default function ManagerDashboard({user,onLogout,reviews,refresh,loading}){
 const [employeeId,setEmployeeId]=useState(String(employees[0].id));
 const [month,setMonth]=useState(monthNow());
 const [quality,setQuality]=useState(3);const [attendance,setAttendance]=useState(3);const [teamwork,setTeamwork]=useState(3);
 const [comment,setComment]=useState('');const [busy,setBusy]=useState(false);const [ai,setAi]=useState('');
 const selected=employees.find(e=>String(e.id)===employeeId);
 const submitted=new Set(reviews.filter(r=>r.review_month===month).map(r=>String(r.employee_id)));
 const average=((quality+attendance+teamwork)/3).toFixed(1);
 async function submit(e){e.preventDefault();setBusy(true);try{await saveReview({employee_id:Number(employeeId),employee_name:selected.name,employee_email:selected.email,review_month:month,output_quality:quality,attendance,teamwork,comment,manager_name:user.name});setComment('');setAi('');await refresh();alert('Monthly review saved successfully.')}catch(err){alert('Save failed: '+err.message)}finally{setBusy(false)}}
 async function assist(){setBusy(true);try{setAi(await generateAI(`Employee: ${selected.name}. Month: ${month}. Output Quality: ${quality}/5, Attendance: ${attendance}/5, Teamwork: ${teamwork}/5. Manager notes: ${comment||'No notes entered yet.'}`))}catch(e){setAi(e.message)}finally{setBusy(false)}}
 return <div className="dashboard"><aside className="sidebar"><div className="sidebar-brand"><Users/>Crystal People</div><p className="sidebar-label">WORKSPACE</p><div className="nav-item active"><ClipboardCheck/>Manager Dashboard</div><div className="sidebar-bottom"><div className="profile"><div className="avatar">SV</div><div><strong>{user.name}</strong><small>Manager</small></div></div><button className="logout-button" onClick={onLogout}><LogOut/>Sign out</button></div></aside>
 <main className="main-content"><header className="topbar"><div><h2>Manager Dashboard</h2><p>Review team performance and provide actionable feedback.</p></div><span className="month-badge">{month}</span></header>
 <section className="welcome-banner"><div><span className="eyebrow">TEAM PERFORMANCE</span><h1>Build a better performing team.</h1><p>Complete monthly check-ins for all 20 employees. Scores are from 1 (needs improvement) to 5 (excellent).</p></div><Sparkles size={50}/></section>
 <section className="stats-grid"><div className="stat-card"><span>Total Employees</span><h2>{employees.length}</h2><small>Team members</small></div><div className="stat-card"><span>Reviews Submitted</span><h2>{submitted.size}</h2><small>For {month}</small></div><div className="stat-card"><span>Pending Reviews</span><h2>{employees.length-submitted.size}</h2><small>Awaiting evaluation</small></div></section>
 <section className="content-card"><div className="section-heading"><div><h2>Submit monthly review</h2><p>One review per employee per month. Submitting again updates that month's review.</p></div><button className="secondary-button" onClick={refresh}><RefreshCw size={15}/> Refresh</button></div>
 <form onSubmit={submit} className="review-form"><div className="form-grid"><label>Employee<select value={employeeId} onChange={e=>setEmployeeId(e.target.value)}>{employees.map(e=><option key={e.id} value={e.id}>{e.name} — {e.department}</option>)}</select></label><label>Review month<input type="month" value={month} onChange={e=>setMonth(e.target.value)} required/></label></div>
 <div className="rating-grid">{[['Output Quality',quality,setQuality],['Attendance',attendance,setAttendance],['Teamwork',teamwork,setTeamwork]].map(([name,value,set])=><div className="rating-card" key={name}><label>{name} <b>{value}/5</b></label><input type="range" min="1" max="5" value={value} onChange={e=>set(Number(e.target.value))}/><div className="range-labels"><span>Needs work</span><span>Excellent</span></div></div>)}</div>
 <label>Manager feedback<textarea rows="4" value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add specific examples, strengths and areas to improve..." required minLength="5"/></label>
 <div className="ai-panel"><div><strong><Sparkles size={16}/> AI feedback assistant</strong><p>Generate constructive feedback and practical improvement actions from the ratings and your notes.</p></div><button type="button" className="secondary-button" disabled={busy} onClick={assist}> {busy?'Working...':'Generate suggestion'}</button>{ai&&<pre className="ai-output">{ai}</pre>}</div>
 <div className="form-actions"><span>Calculated average: <b>{average}/5</b></span><button className="login-button submit-review" disabled={busy}><Save size={17}/>{busy?'Please wait':'Submit monthly review'}</button></div></form></section>
 <section className="content-card"><div className="section-heading"><div><h2>Team review status</h2><p>{month} review completion</p></div></div><div className="employee-list">{employees.map(e=><div className="employee-row" key={e.id}><div className="avatar">{e.name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div className="employee-info"><strong>{e.name}</strong><small>{e.designation}</small></div><span className={submitted.has(String(e.id))?'status-done':'status-pending'}>{submitted.has(String(e.id))?'Submitted':'Pending'}</span></div>)}</div></section>
 </main></div>
}
