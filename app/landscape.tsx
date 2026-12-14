export default function Landscape(){
return <svg className="art" viewBox="0 0 900 600" preserveAspectRatio="xMidYMax slice" aria-hidden>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stopColor="#f7eddb"/><stop offset=".62" stopColor="#ffcc93"/></linearGradient>
<linearGradient id="mist"><stop stopColor="#fcf8ee"/><stop offset=".65" stopColor="#fcf8ee" stopOpacity="0"/></linearGradient>
<filter id="paper"><feTurbulence baseFrequency=".48" numOctaves="3"/></filter>
<path id="pine" d="M0 0l-6 20 3-2-7 15 5-2-9 17 12-3v9h4v-9l12 3-9-17 5 2-7-15 3 2Z"/>
</defs>
<path fill="url(#sky)" d="M0 0H900V600H0Z"/>
<circle cx="578" cy="228" r="115" fill="#fff5c8"/>
{[0,1,2,3,4].map((n)=>{
const y=(i:number)=>Math.round(262+n*66+Math.sin(i*.012+n*2)*38+Math.sin(i*.034)*9+Math.sin(i*1.72)*4-Math.abs(i-440)*.18)
return <g key={n} fill={['#e7ae80','#c98160','#9c6256','#465458','#183d40'][n]}>
<path d={'M0 600'+Array.from({length:301},(_,i)=>' L'+i*3+' '+y(i*3)).join('')+'V600Z'}/>
{n>=3&&Array.from({length:225},(_,i)=><use key={i} href="#pine" transform={`translate(${i*4} ${y(i*4)+7}) scale(${(.18+(i*19%31)/50)*(n-2)}) translate(0 -48)`}/>)}
</g>})}
<path fill="#123235" d="M250 610Q520 565 628 417L679 394 717 399 793 441 900 471V610Z"/>
<path stroke="#273737" strokeWidth="13" d="M685 410V204M635 252H735"/>
{[0,1,2,3].map(i=><path key={i} transform={`translate(${355+i*43} ${170-i*16+20*Math.sin(i*4)})`} stroke="#394644" strokeWidth="2" fill="none" d="M0 0q8 0 13 6 3-8 12-10"/>)}
<path filter="url(#paper)" opacity=".15" d="M0 0H900V600H0Z"/>
<path fill="url(#mist)" d="M0 0H900V600H0Z"/>
</svg>}
