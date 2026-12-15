import React,{useState,useEffect} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight,Pause,Play,MapPin,ReceiptIndianRupee,Building2,FileCheck2,MailOpen} from 'lucide-react'
const slides=[
 ['signing','Your finances,','in clear focus.','From personal tax returns to company audits, we help you understand your accounts and decide what to do next.'],
 ['towers','Starting up,','step by step.','Choose a business structure, plan registrations and set up your books with a chartered accountant.'],
 ['hall','A closer look','at your books.','Prepare for an audit, reconcile your accounts or work through a notice with our team in Bhadrachalam.']
]
export function Cover({show}){
 const [slide,set]=useState(0)
 const [stop,pause]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 useEffect(()=>{if(!stop){const t=setTimeout(()=>set((slide+1)%3),8500);return ()=>clearTimeout(t)}},[slide,stop])
 const [,first,last,body]=slides[slide]
 return <>
 <div className="wrap cover">
 <div className="copy"><div className="eyebrow">Chartered Accountants</div>
 <div className="words" key={slide}><h1>{first}<br/><em>{last}</em></h1><p>{body}</p></div>
 <div className="actions"><button className="btn" onClick={()=>show(null)}>Request a consultation <ArrowUpRight/></button><a href="#Services">Our services <ArrowRight/></a></div>
 <div className="place"><MapPin/>Bhadrachalam, Telangana<span/>Since 2023</div></div>
 <div className="visual"><div className="frame">{slides.map(([src],i)=><img alt="" key={src} src={'/'+src+'.webp'} className={slide===i?'active':''}/>)}
 <div className="controls"><button aria-label="Previous slide" onClick={()=>set((slide+2)%3)}><ArrowLeft/></button>0{slide+1}<span><i style={{width:(slide+1)*100/3+'%'}}/></span>03<button aria-label="Next slide" onClick={()=>set((slide+1)%3)}><ArrowRight/></button><button aria-label={stop?'Play introduction':'Pause introduction'} onClick={()=>pause(!stop)}>{stop?<Play/>:<Pause/>}</button></div></div>
 <div className="seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"/></defs><text><textPath href="#ring" textLength="286">SRI KRISHNA &amp; ASSOCIATES • EST. 2023 • </textPath></text></svg><b>SK</b></div></div></div>
 <div className="quick"><div className="wrap">{[[ReceiptIndianRupee,'File my taxes',0],[Building2,'Start a business',6],[FileCheck2,'Register for GST',2],[MailOpen,'Income tax notice',9]].map(([Icon,label,id])=><button key={label} onClick={()=>show(id)}><Icon/>{label}<ArrowUpRight/></button>)}</div></div>
 </>
}
