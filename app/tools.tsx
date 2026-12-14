import {useState,useEffect} from 'react'
function useLocal<T,>(key:string,initial:T){
 const [data,set]=useState(initial)
 useEffect(()=>{const s=localStorage.getItem(key);if(s)set(JSON.parse(s))},[key])
 return [data,(v:T)=>{localStorage.setItem(key,JSON.stringify(v));set(v)}] as const
}
const minutes=(t:string)=>Number(t.slice(0,2))*60+Number(t.slice(3))
const duration=(a:string,b:string)=>minutes(b)-minutes(a)
const fmt=(n:number)=>Math.floor(n/60)+' h '+String(n%60).padStart(2,'0')
type Visit={person:string,start:string,end:string}
const total=(list:Visit[])=>list.reduce((s,v)=>s+duration(v.start,v.end),0)
export function Meetings(){
 const [all,save]=useLocal('meetings-v1',[{title:'Prière du matin',kind:'Prière',date:'2026-12-12',start:'08:00',end:'12:00',visits:[{person:'Paul',start:'08:00',end:'08:10'},{person:'Marie',start:'08:00',end:'10:00'}]}])
 const [index,select]=useState(0)
 const m=all[index]
 function update(visits:Visit[]){save(all.map(a=>a===m?{...m,visits}:a))}
 return <><h2>Mes réunions</h2>
 <article>{all.length} réunion(s) · {fmt(total(all.map(a=>({...a,person:''}))))} de réunions · {fmt(total(all.flatMap(a=>a.visits)))} de participation cumulée</article>
 <details><summary>+ Planifier une réunion</summary><form onSubmit={e=>{
 e.preventDefault()
 const f=e.currentTarget,d=new FormData(f),get=(k:string)=>String(d.get(k))
 if(get('end')<=get('start'))return alert('Vérifiez les horaires.')
 save([{title:get('title'),kind:get('kind'),date:get('date'),start:get('start'),end:get('end'),visits:[]},...all]);select(0);f.reset();f.closest('details')!.open=false
 }}>
 <label>Nom<input required name="title"/></label><label>Type<input required name="kind"/></label><label>Date<input required name="date" type="date"/></label>
 <Times/><button>Créer</button></form></details>
 <select aria-label="Réunion" value={index} onChange={e=>select(+e.target.value)}>{all.map((a,i)=><option key={i} value={i}>{a.date} · {a.title}</option>)}</select>
 <article><b>{m.kind} · {m.start} – {m.end} · {fmt(duration(m.start,m.end))}</b>
 <p>{new Set(m.visits.map(v=>v.person.toLowerCase())).size} participant(s) · {fmt(total(m.visits))} de participation</p>
 {m.visits.map((v,i)=><div className="line" key={i}>{v.person} · {v.start} – {v.end} · {fmt(duration(v.start,v.end))}<button className="link" onClick={()=>update(m.visits.filter(a=>a!==v))}>Retirer</button></div>)}
 <form key={m.title+m.date+index} onSubmit={e=>{
 e.preventDefault();const d=new FormData(e.currentTarget),person=String(d.get('person')).trim(),start=String(d.get('start')),end=String(d.get('end'))
 if(!person||start>=end||m.visits.some(v=>v.person.toLowerCase()===person.toLowerCase()&&start<v.end&&end>v.start))return alert('Vérifiez le nom et les horaires. Deux passages ne peuvent pas se chevaucher.')
 update([...m.visits,{person,start,end}]);e.currentTarget.reset()
 }}><label>Participant<input required name="person"/></label><Times from={m.start} to={m.end}/><button>Ajouter un passage</button></form></article></>
}
function Times({from,to}:{from?:string,to?:string}){
 return <div className="row"><label>{from?'Arrivée':'Début'}<input required type="time" min={from} max={to} defaultValue={from} name="start"/></label><label>{to?'Départ':'Fin'}<input required type="time" min={from} max={to} defaultValue={to} name="end"/></label></div>
}
type Partner={name:string,amount:number,payments:number[]}
const paid=(p:Partner)=>p.payments.reduce((a,b)=>a+b,0)
const needs=[[10,5],[50,3],[100,2]]
export function Fund({admin,name}:{admin:boolean,name:string}){
 const [people,save]=useLocal<Partner[]>('ara-v1',[{name:'Marie',amount:50,payments:[2,1]},{name:'Paul',amount:100,payments:[]}])
 const [months,set]=useState(1)
 const me=people[2]
 const goal=needs.reduce((s,[a,n])=>s+a*n*12,0)
 const sum=people.reduce((s,p)=>s+paid(p)*p.amount,0)
 function modify(p:Partner,payments:number[]){save(people.map(a=>a===p?{...a,payments}:a))}
 return <><h2>Conférence annuelle</h2>
 <article><small>Auvergne-Rhône-Alpes · 12 mois</small><h3>{sum} € collectés sur {goal} €</h3><progress value={sum} max={goal}/><p>{people.length} partenaires · {people.reduce((s,p)=>s+p.amount*12,0)} € promis</p></article>
 {admin?<article><h3>Suivi des partenaires</h3>{people.map((p,i)=><div className="line" key={i}>{p.name} · {p.amount} €/mois · {paid(p)} mois réglés · {paid(p)*p.amount} €
 {paid(p)<12&&<button onClick={()=>modify(p,[...p.payments,1])}>Enregistrer un mois</button>}
 {!!paid(p)&&<button className="link" onClick={()=>{if(confirm('Simuler le remboursement du dernier versement ?'))modify(p,p.payments.slice(0,-1))}}>Rembourser le dernier versement</button>}</div>)}</article>:!me?<article><h3>Choisir mon engagement</h3>{needs.map(([a,n])=>{
 const left=n-people.filter(p=>p.amount===a).length
 return <div key={a} className="line"><b>{a} € / mois</b>{left} place(s) sur {n}<button disabled={!left} onClick={()=>save([...people,{name,amount:a,payments:[]}])}>Je m’engage</button></div>})}</article>:
 <article><h3>{me.name} · {me.amount} € par mois</h3><p>{paid(me)} mois couverts sur 12 · {paid(me)*me.amount} € versés</p>
 {paid(me)<12&&<div className="row"><label>Mois à couvrir<select value={months} onChange={e=>set(+e.target.value)}>{Array.from({length:12-paid(me)},(_,i)=><option key={i}>{i+1}</option>)}</select></label><button onClick={()=>{modify(me,[...me.payments,months]);set(1)}}>Simuler le versement de {months*me.amount} €</button></div>}
 {me.payments.map((n,i)=><div className="line" key={i}>Versement {i+1} · {n} mois · {n*me.amount} €</div>)}
 {!!paid(me)&&<button className="link" onClick={()=>window.print()}>Imprimer mon relevé de démonstration</button>}</article>}
 <p>Simulation partagée sur ce navigateur avec un seul profil adhérent de test. Aucun débit réel.</p></>
}
