import React,{useState,useEffect} from 'react';
import Login from './pages/Login';
import ManagerDashboard from './pages/ManagerDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import {getReviews} from './lib';
import './App.css';
export default function App(){
 const [user,setUser]=useState(()=>{try{return JSON.parse(sessionStorage.getItem('crystal_user'))}catch{return null}});
 const [reviews,setReviews]=useState([]);
 const [loading,setLoading]=useState(false);
 async function refresh(){setLoading(true);try{setReviews(await getReviews())}catch(e){console.error(e);alert('Could not load Supabase reviews: '+e.message)}finally{setLoading(false)}}
 useEffect(()=>{if(user)refresh()},[user]);
 const login=u=>{sessionStorage.setItem('crystal_user',JSON.stringify(u));setUser(u)};
 const logout=()=>{sessionStorage.removeItem('crystal_user');setUser(null);setReviews([])};
 if(!user)return <Login onLogin={login}/>;
 return user.role==='manager'?<ManagerDashboard user={user} onLogout={logout} reviews={reviews} refresh={refresh} loading={loading}/>:<EmployeeDashboard user={user} onLogout={logout} reviews={reviews} loading={loading}/>;
}
