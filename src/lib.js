import { createClient } from '@supabase/supabase-js';
import { employees } from './data/users';
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && key ? createClient(url,key) : null;
const STORAGE_KEY='crystal_reviews_v1';
export async function getReviews(){
  if(supabase){ const {data,error}=await supabase.from('reviews').select('*').order('review_month',{ascending:false}); if(error) throw error; return data||[]; }
  try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')}catch{return []}
}
export async function saveReview(review){
  if(supabase){const {data,error}=await supabase.from('reviews').upsert(review,{onConflict:'employee_id,review_month'}).select().single(); if(error) throw error; return data;}
  const rows=await getReviews();
  const next=[...rows.filter(r=>!(String(r.employee_id)===String(review.employee_id)&&r.review_month===review.review_month)),{...review,id:crypto.randomUUID(),created_at:new Date().toISOString()}];
  localStorage.setItem(STORAGE_KEY,JSON.stringify(next)); return next[next.length-1];
}
export async function generateAI(text){
 const key=import.meta.env.VITE_GEMINI_API_KEY;
 if(!key) return 'AI is not configured yet. Add VITE_GEMINI_API_KEY to .env.local to enable AI feedback assistance.';
 const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:`You are an HR performance coach. Give concise, specific, constructive feedback and 2 practical improvement actions. Avoid making unsupported claims.\n${text}`}]}]})});
 const data=await response.json(); if(!response.ok) throw new Error(data.error?.message||'AI request failed');
 return data.candidates?.[0]?.content?.parts?.map(p=>p.text).join('\n')||'No AI response returned.';
}
export const employeeFor = id => employees.find(e=>String(e.id)===String(id));
