import React,{useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Phone,Mail,MapPin,ArrowUpRight,ArrowRight,Menu,X,FileCheck2,BookOpen,Landmark,ChartNoAxesCombined,ReceiptIndianRupee,Building2} from 'lucide-react'
import './style.css'
import './edition.css'
import {Tools,Booking,Process,Library,DownloadList} from './Studio'
import {Sun,Moon,MessageCircle} from 'lucide-react'
import {Team,FAQ,useMotion} from './Motion'

const team=[['pro','CA P Bala Sri Krishna Mahendra','CEO & Founder'],['nikkiii','CMA Nikhitha','Operations Manager'],['CFO','P Muni Kesav Rao','Chief Financial Officer'],['DSCF9352','P Sri Maha Lakshmi','Human Resources']]
import {Cover} from './Front'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import {resources,social,mapUrl} from './data'
import {ScrollText,FolderCheck,Users,IdCard,FileWarning,Wallet,Calculator} from 'lucide-react'
const services=[
 [ReceiptIndianRupee,'Income tax planning','Tax','Plan deductions and prepare your income tax return.','Income records, Form 16 or Form 26AS and investment proofs'],
 [Landmark,'Audit & assurance','Business','Review financial statements and internal controls through statutory, internal, tax or special purpose audits.','Reporting period, financial statements and audit scope'],
 [FileCheck2,'GST & indirect tax','Tax','Register for GST, prepare returns and review input tax credits.','Business details, sales invoices and purchase records'],
 [BookOpen,'Accounting & bookkeeping','Business','Organise transactions, reconcile bank accounts and maintain your books.','Bank statements and transaction records'],
 [ChartNoAxesCombined,'Business advisory','Business','Build a budget, assess risks and plan the next stage of your business.','Business goals and current financial figures'],
 [ScrollText,'Financial reporting','Business','Prepare financial statements and understand the figures behind your results.','Trial balance and previous financial statements'],
 [Building2,'Corporate compliance','Business','Discuss your business structure, company registration and statutory filings.','Proposed ownership structure or existing registration details'],
 [Wallet,'Payroll services','Payroll','Calculate salaries, organise deductions and prepare employee pay records.','Pay cycle and salary structure'],
 [Users,'EPF & ESI','Payroll','Arrange employer registration and prepare recurring EPF and ESI returns.','Employee count and existing registrations'],
 [FileWarning,'Income tax notices','Notices','Review an assessment, identify discrepancies and prepare a response or correction.','Notice date, response deadline and relevant return'],
 [FolderCheck,'GST notices & demands','Notices','Compare a demand with filed returns and prepare a reply with supporting records.','Notice date, response deadline and GST period'],
 [IdCard,'TDS, PAN & TAN','Tax','Apply for PAN or TAN, file TDS returns and resolve corrections or demands.','Application status or the relevant filing period']
]
const bios=['Leads the practice and helps clients work through complex financial questions.','Applies her cost accounting background to the firm’s day-to-day operations.','Oversees financial planning, business strategy and new opportunities.','Supports staff development and the firm’s workplace culture.']
const docs=['Salary slips or business income records','Investment and insurance proofs','Bank statements','Form 16 or Form 26AS','Rental income or property details, if applicable']
const questions=[
 ['How can a CA help with tax filing?','A CA reviews your income records, checks deductions and prepares your return. The firm also assists with assessments and audits.'],
 ['What documents should I gather?',<>See the <a href="#Resources">tax document checklist</a>. The exact records depend on your sources of income.</>],
 ['Can you help with GST registration and returns?','Yes. The team handles registration, monthly or quarterly filings, GST audits and input credit reviews.'],
 ['What kinds of audits do you conduct?','We conduct statutory, internal, tax and special purpose audits.'],
 ['How do I get started?','Call or email the office with a brief description of your question and a suitable time to talk.'],
 ['How does tax planning differ from compliance?','Planning looks ahead at deductions, exemptions and timing. Compliance covers accurate records, returns and filing deadlines.'],
 ['Do you advise startups?','Yes. We assist with budgeting, financial planning, registration and ongoing compliance.'],
 ['How do you support company incorporation?','We discuss entity options, digital signatures and director identification, then help with MCA registration and applicable PAN, TAN and GST applications.'],
 ['What will the work cost?','Fees depend on the scope and complexity of your request. Contact the office for a quote.']
]
const phone=<a href="tel:+919959629744"><Phone/> +91 99596 29744</a>
const mail=<a href="mailto:ca.pbskm@gmail.com"><Mail/> ca.pbskm@gmail.com</a>
const links=['Services','Firm','Team','Tools','Resources','Contact']
function Checklist(){
 const [items,set]=useState([])
 return <article className="list"><Calculator/><h3>Tax document checklist</h3><p>Gather the items that apply to you. This list resets on refresh.</p>
 {docs.map(d=><label key={d}><input type="checkbox" checked={items.includes(d)} onChange={e=>set(e.target.checked?[...items,d]:items.filter(x=>x!==d))}/>{d}</label>)}
 <div className="row"><b>{items.length} of 5 collected</b><button onClick={()=>set([])}>Reset</button></div><DownloadList title="Tax documents" items={docs}/><DownloadList title="Business records" items={['Sales and purchase registers','Bank statements','Payroll summaries','Previous accounts and returns']}/></article>
}
const slug=s=>'#service/'+s[1].toLowerCase().replace(/[^a-z0-9]+/g,'-')
const telugu=['ఆదాయపు పన్ను ప్రణాళిక','ఆడిట్ సేవలు','జీఎస్‌టీ సేవలు','ఖాతాల నిర్వహణ','వ్యాపార సలహాలు','ఆర్థిక నివేదికలు','కంపెనీ నమోదు','జీతాల నిర్వహణ','ఈపీఎఫ్, ఈఎస్ఐ','ఆదాయపు పన్ను నోటీసులు','జీఎస్‌టీ నోటీసులు','టీడీఎస్, పాన్, టాన్']
function App(){
 const [hash,route]=useState(location.hash)
 const [dark,theme]=useState(()=>localStorage.getItem('sk-theme')==='dark')
 const te=hash==='#telugu'
 const page=services.find(s=>slug(s)===hash)
 React.useEffect(()=>{
 const listener=()=>{route(location.hash);toggle(false)}
 window.addEventListener('hashchange',listener)
 return ()=>window.removeEventListener('hashchange',listener)
 },[])
 React.useEffect(()=>{
 document.documentElement.classList.toggle('dark',dark)
 localStorage.setItem('sk-theme',dark?'dark':'light')
 },[dark])
 React.useEffect(()=>{
 document.documentElement.lang=te?'te':'en'
 document.title=(page?.[1]||(te?'చార్టర్డ్ అకౌంటెంట్స్':'Chartered Accountants in Bhadrachalam'))+' | Sri Krishna & Associates'
 if(page||te)window.scrollTo({top:0,behavior:'instant'})
 else if(hash)requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView())
 },[hash])
 const visit=s=>{if(s==null)show(null);else location.hash=slug(typeof s==='number'?services[s]:s)}

 useMotion(page||te)
 React.useEffect(()=>{
  if(!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)return
  const follow=e=>{
   const b=e.target.closest('.btn')
   if(!b)return
   const r=b.getBoundingClientRect()
   b.style.translate=((e.clientX-r.left-r.width/2)*.055)+'px '+((e.clientY-r.top-r.height/2)*.12)+'px'
  }
  const reset=e=>{const b=e.target.closest('.btn');if(b)b.style.translate=''}
  document.addEventListener('pointermove',follow)
  document.addEventListener('pointerout',reset)
  return ()=>{document.removeEventListener('pointermove',follow);document.removeEventListener('pointerout',reset)}
 },[])
 const [category,filter]=useState('Tax'),[item,pick]=useState(null),[menu,toggle]=useState(false)
 const ref=useRef()
 function show(s){pick(typeof s==='number'?services[s]:s);toggle(false);ref.current.showModal()}
 const categories=[['Tax','Tax & GST'],['Business','Business & audit'],['Payroll','Payroll & benefits'],['Notices','Notices & demands']]
 return <><div className="opening" aria-hidden="true">SK</div><div id="Home"/><header><div className="progress"/><div className="wrap row">
 <a className="logo" href="#Home"><b>SK</b><span>Sri Krishna &amp; Associates<small>Chartered Accountants</small></span></a>
 <nav className={menu?'open':''}>{links.map(l=><a key={l} href={'#'+l} onClick={()=>toggle(false)}>{l==='Firm'?'Our firm':l}</a>)}<a href="#Guides" onClick={()=>toggle(false)}>Guides</a></nav>
 <div className="prefs"><a href={te?'#Home':'#telugu'}>{te?'English':'తెలుగు'}</a><button aria-label="Toggle dark mode" aria-pressed={dark} onClick={()=>theme(!dark)}>{dark?<Sun/>:<Moon/>}</button></div>
 <a className="call" aria-label="Call +91 99596 29744" href="tel:+919959629744"><Phone/> <span>+91 99596 29744</span></a>
 <button className="menu" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
 <main>{page?<section className="wrap detail" key={hash}><a className="line" href="#Services">← All services</a><div className="split"><div><div className="eyebrow">{page[2]}</div><h1>{page[1]}</h1><p>{page[3]}</p><button className="btn" onClick={()=>show(page)}>Request a consultation <ArrowUpRight/></button></div><article><h3>Before we meet</h3><p>{page[4]}.</p><p>Note your main question, any deadlines and the period you want to discuss. Please keep sensitive records out of the initial email.</p><DownloadList title={page[1]} items={[page[4],'Relevant dates','Questions for the team']}/></article></div><h3>Related services</h3><div className="switches">{services.filter(s=>s!==page&&s[2]===page[2]).map(s=><a className="line" key={s[1]} href={slug(s)}>{s[1]} <ArrowRight/></a>)}</div></section>:te?<><section className="wrap telugu"><div className="eyebrow">భద్రాచలం · తెలంగాణ</div><h2>శ్రీ కృష్ణ అండ్ అసోసియేట్స్</h2><p>వ్యక్తులు, కొత్త వ్యాపారాలు, కంపెనీలకు పన్నులు, ఖాతాలు, ఆడిట్ విషయాల్లో సహాయం అందిస్తాము. మీకు కావాల్సిన సేవను ఎంచుకుని సమావేశం కోసం అభ్యర్థించండి.</p><div className="results">{telugu.map((n,i)=><button key={n} onClick={()=>show(services[i])}>{n}<ArrowUpRight/></button>)}</div></section><Tools te/></>:<><Cover show={visit}/>
 <section className="wrap directory" id="Services"><div className="eyebrow">Practice areas</div><h2>What brings you here?</h2>
 <div className="finder"><div className="tabs">{categories.map(([k,label],i)=><button key={k} aria-pressed={category===k} onClick={()=>filter(k)}><small>0{i+1}</small>{label}<ArrowRight/></button>)}</div>
 <div className="results" key={category}>{services.filter(s=>s[2]===category).map((s,i)=>{let [Icon,title,,desc]=s;return <button key={title} style={{'--order':i}} onClick={()=>visit(s)}><Icon/><span><strong>{title}</strong>{desc}</span><ArrowUpRight/></button>})}</div></div></section>
 <div className="tint"><section className="wrap split" id="Firm"><div className="editorial"><img loading="lazy" src="/hall.webp" alt=""/></div><div><div className="eyebrow">Our firm</div><h2>Local roots.<br/><em>Personal attention.</em></h2><p>Sri Krishna & Associates opened in Bhadrachalam in 2023. We work with individuals, founders and established companies on the numbers behind their decisions.</p><p>Bring us a question, a set of accounts or a letter from the tax department. We’ll explain which records matter, what the figures mean and where to start.</p><a className="line" href="#Team">Meet the team <ArrowRight/></a></div></section></div>
 <Process show={visit}/><div className="team"><div className="wrap split"><div><div className="eyebrow">People</div><h2>Behind the practice</h2><p>Our team brings together chartered accountancy, cost accounting, financial management and operations.</p></div><Team team={team} bios={bios}/></div></div>
  <Tools/><Library/><div><section className="wrap" id="Resources"><div className="eyebrow">Client resources</div><h2>Before your first meeting</h2><div className="split"><Checklist/><article className="list"><Landmark/><h3>Official portals</h3><p>Open an official department or professional body website.</p>{resources.map(([url,title])=><a key={url} href={url} target="_blank" rel="noreferrer">{title}<ArrowUpRight/></a>)}</article></div></section></div>
 <section className="wrap split" id="FAQs"><div><div className="eyebrow">FAQs</div><h2>Questions we hear</h2><button className="btn" onClick={()=>show(null)}>Ask the team <ArrowUpRight/></button></div><div>{questions.map(([q,a])=><FAQ key={q} q={q} a={a}/>)}</div></section></>}</main>
 <footer className="night" id="Contact"><section className="wrap split"><div><div className="eyebrow">Contact us</div><h2>Let’s talk.</h2><p>ITDA Road, Bhadrachalam, Telangana 507111, India</p>{phone}{mail}<a href="https://maps.google.com/?q=Sri+Krishna+and+Associates+Bhadrachalam" target="_blank" rel="noreferrer">Get directions <ArrowUpRight/></a><div className="social">{social.map(([url,name])=><a key={name} href={url}>{name==='twitter'?'X':name}</a>)}</div></div><iframe title="Sri Krishna and Associates office location" src={mapUrl} loading="lazy"/></section>
 <div className="wrap footlinks">{['Services','Firm','Team','Tools','Guides','Resources','FAQs'].map(l=><a key={l} href={'#'+l}>{l}</a>)}</div><div className="wrap row credits"><span>© Sri Krishna & Associates</span><span>Designed & developed by Akhil Sai Ram</span><a href="#Home">Back to top ↑</a></div></footer>
 <div className="mobilebar"><a href="#Services">Services</a><a href="#Tools">Tools</a><a href="#FAQs">FAQs</a><button onClick={()=>show(null)}>Meet us</button></div>
 <button className="floating" aria-label="Contact the office" onClick={()=>show(null)}><MessageCircle/></button>
 <dialog ref={ref} aria-labelledby="title"><button className="close" aria-label="Close" onClick={()=>ref.current.close()}><X/></button><div className="eyebrow">Sri Krishna & Associates</div><h2 id="title">{te?(item?telugu[services.indexOf(item)]:'సమావేశం'):item?.[1]||'Arrange a meeting'}</h2>
 <Booking key={(item?.[1]||'general')+te} services={services} item={item} te={te}/><div className="direct">{phone}{mail}</div></dialog>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
