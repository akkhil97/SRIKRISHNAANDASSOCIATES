import React,{useEffect,useRef,useState} from 'react'
import {ChevronLeft,ChevronRight,Pause,Play,Plus} from 'lucide-react'

export function Team({team,bios}){
 const [current,set]=useState(0)
 const [paused,pause]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [hover,hold]=useState(false)
 const [visible,show]=useState(false)
 const area=useRef(null),touch=useRef(null)
 const index=((current%team.length)+team.length)%team.length
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting),{threshold:.4})
  observer.observe(area.current)
  return ()=>observer.disconnect()
 },[])
 useEffect(()=>{
  if(paused||hover||!visible)return
  const id=setTimeout(()=>set(n=>n+1),5000)
  return ()=>clearTimeout(id)
 },[current,paused,hover,visible])
 function move(by){set(n=>n+by)}
 return <section id="Team" ref={area} aria-roledescription="carousel" aria-label="Our team"
 onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}>
 <h2 className="eyebrow">Our team</h2>
 <div className="stage" onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)}
 onTouchStart={e=>{touch.current=e.touches[0]}}
 onTouchEnd={e=>{if(!touch.current)return
 const end=e.changedTouches[0],dx=end.clientX-touch.current.clientX
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-touch.current.clientY))move(dx<0?1:-1)
 touch.current=null}}>
 <div className="slides" aria-live={paused?'polite':'off'}>
 {team.map(([src,name,role],i)=>{
 const distance=(i-index+team.length)%team.length
 const offset=distance>team.length/2?distance-team.length:distance
 return <article key={src} aria-hidden={i!==index} style={{'--offset':Math.sign(offset)}}>
 <img src={'/'+src+'.webp'} alt={name} width="100" height="100" draggable="false"/>
 <h3>{name}</h3><strong>{role}</strong><p>{bios[i]}</p><button className="profile" tabIndex={i===index?0:-1} onClick={e=>{pause(true);e.currentTarget.nextElementSibling.showModal()}}>View profile ↗</button><dialog aria-label={name}><button className="dismiss" onClick={e=>e.currentTarget.parentElement.close()}>Close ×</button><img src={'/'+src+'.webp'} alt={name}/><h3>{name}</h3><strong>{role}</strong><p>{bios[i]}</p><a href={'mailto:ca.pbskm@gmail.com?subject='+encodeURIComponent('Enquiry for '+name)}>Contact via the office ↗</a></dialog>
 </article>})}</div>
 <button aria-label="Previous team member" onClick={()=>move(-1)}><ChevronLeft/></button>
 <button aria-label="Next team member" onClick={()=>move(1)}><ChevronRight/></button>
 </div>
 <div className="dots">{team.map(([,n],i)=><button key={n} aria-label={'Show '+n} aria-current={index===i} onClick={()=>set(i)}/>)}
 <button className="pause" aria-label={paused?'Play slideshow':'Pause slideshow'} onClick={()=>pause(!paused)}>{paused?<Play/>:<Pause/>}</button></div>
 </section>
}
export function FAQ({q,a}){
 const [open,set]=useState(false)
 return <article className="faq"><button aria-expanded={open} onClick={()=>set(!open)}>{q}<Plus/></button>
 <div inert={!open}><div><p>{a}</p></div></div></article>
}
export function useMotion(route){
 useEffect(()=>{
 const observer=new IntersectionObserver(entries=>{
 entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('seen');observer.unobserve(target)}
 })
 },{rootMargin:'0px 0px -3% 0px'})
 document.querySelectorAll('.process,.library,.studio,.directory,.list,#FAQs>div,footer section,#Firm>div,.team .wrap').forEach(el=>{
 el.classList.add('reveal');observer.observe(el)
 })
 return ()=>observer.disconnect()
 },[route])
}
