'use client'
import {useState,useEffect} from 'react'
import {Sunrise,Clock3,HeartHandshake,ArrowRight,UsersRound} from 'lucide-react'
import Landscape from './landscape'
import {Meetings,Fund} from './tools'

export default function Home(){
 const [page,set]=useState('')
 const [inside,enter]=useState(false)
 const [name,identify]=useState('Camille')
 useEffect(()=>{
 function route(){
 const host=location.hostname.split('.')[0]
 set(location.hash.slice(1)||({pointage:'pointage',cagnotara:'membre'} as Record<string,string>)[host]||'accueil')
 enter(false)
 }
 route()
 window.addEventListener('hashchange',route)
 return ()=>window.removeEventListener('hashchange',route)
 },[])
 const admin=page==='admin', clock=page==='pointage', signup=page==='inscription'
 const landing=!page||['accueil','equipe'].includes(page)
 return <>
 <header><a className="brand" href="#accueil"><Sunrise size={36}/>TeaMbock</a>
 {landing?<nav><a href="#equipe">À propos</a><a href="#pointage">Pointage</a><a className="btn" href="#membre">CagnotARA <ArrowRight/></a></nav>:<a href="#accueil">{inside?'Quitter la démo':'Retour à l’accueil'}</a>}</header>
 {landing?<main>
 <section className="hero"><Landscape/><div className="intro">
 <small>Communauté chrétienne · CMCI</small>
 <h1>Grandir ensemble<br/><em>dans la foi.</em></h1>
 <p>Bienvenue chez TeaMbock, une famille spirituelle unie en Christ pour prier, partager et servir.</p>
 <div className="row"><a className="btn" href="#pointage"><Clock3/>Pointage</a><a className="btn light" href="#membre"><HeartHandshake/>CagnotARA</a></div>
 </div></section>
 <section id="equipe"><div><small>À propos</small><h2>Notre équipe</h2></div><p>Au sein du ministère CMCI, nous sommes réunis autour de Mbock, notre père spirituel. Chacun peut être accompagné dans sa marche avec Dieu et, à son tour, accompagner d’autres personnes.</p></section>
 </main>:<main className="space">
 <small>{clock?'Pointage':'CagnotARA'} · Démonstration locale</small>
 {inside?clock?<Meetings/>:<Fund admin={admin} name={name}/>:<article className="login">
 <UsersRound/><h2>{signup?'Créer mon compte':clock||admin?'Connexion administrateur':'Espace adhérent'}</h2>
 <p>Utilisez des informations fictives. Aucun compte réel ne sera créé. Accès simulé sans vérification.</p>
 <form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);identify(String(d.get('nom')||'Camille'));enter(true)}} key={page}>
 {signup&&<label>Prénom et nom<input name="nom" required/></label>}
 <label>Adresse e-mail<input type="email" placeholder="camille@example.com" required/></label>
 <label>Mot de passe fictif<input type="password" autoComplete="new-password" required minLength={6} placeholder="6 caractères minimum"/></label>
 <button>{signup?'Créer mon compte':'Se connecter'} <ArrowRight/></button></form>
 <button className="link" onClick={()=>enter(true)}>Explorer la démo sans identifiants</button>
 {!clock&&<p>{!admin&&!signup&&<a href="#inscription">Créer un compte adhérent</a>}<br/><a href={signup||admin?'#membre':'#admin'}>{signup||admin?'Connexion adhérent':'Connexion administrateur'}</a></p>}
 </article>}</main>}
 <footer>© TeaMbock · CMCI <a href="#pointage">Admin Pointage</a><a href="#admin">Admin CagnotARA</a></footer>
 </>
}
