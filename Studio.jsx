import React,{useState} from 'react'
import {ArrowUpRight,CalendarDays,Download,ArrowRight} from 'lucide-react'
import {estimate} from './finance'
const money=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2})
const gstLink='https://tutorial.gst.gov.in/downloads/news/welcome_kit_for_new_taxpyers.pdf#page=20'
const taxLink='https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1'
export function Tools({te=false}){
 const [mode,change]=useState(0),[amount,set]=useState('10000'),[rate,update]=useState('18'),[months,term]=useState('36'),[inc,include]=useState(false)
 const names=te?['జీఎస్‌టీ','ఈఎంఐ','ఆదాయపు పన్ను']:['GST','Loan EMI','Income tax']
 const fields=te?['మొత్తం (₹)','రుణం (₹)','పన్ను వర్తించే వార్షిక ఆదాయం (₹)']:['Invoice amount (₹)','Principal (₹)','Annual taxable income (₹)']
 const labels=te?[['జీఎస్‌టీ','పన్ను ముందు','మొత్తం'],['నెలవారీ ఈఎంఐ','వడ్డీ','మొత్తం చెల్లింపు'],['అంచనా పన్ను','సెస్ ముందు','సెస్']]:[['GST amount','Before tax','Invoice total'],['Monthly payment','Total interest','Total repayment'],['Estimated tax','After relief, before cess','Health & education cess']]
 const valid=amount!==''&&+amount>=0&&+amount<=(mode===2?5000000:1e11)&&(mode===2||(rate!==''&&+rate>=0&&+rate<=100))&&(mode!==1||(+months>=1&&+months<=600&&Number.isInteger(+months)))
 const result=estimate(mode,+amount,+rate,+months,inc)
 return <div className="studio"><section id="Tools" className="wrap"><div className="eyebrow">{te?'ఆర్థిక సాధనాలు':'Financial tools'}</div>
 <h2>{te?'మీ లెక్కలు చూసుకోండి':'Run the numbers'}</h2>
 <div className="desk"><div><div className="switches">{names.map((n,i)=><button key={i} aria-pressed={i===mode} onClick={()=>{change(i);set(['10000','500000','1500000'][i]);update(i?'9':'18');term('36');include(false)}}>{n}</button>)}</div>
 <label>{fields[mode]}<input type="number" min="0" value={amount} onChange={e=>set(e.target.value)}/></label>
 {mode!==2&&<label>{mode?(te?'వార్షిక వడ్డీ (%)':'Annual interest (%)'):(te?'జీఎస్‌టీ రేటు (%)':'GST rate (%)')}<input type="number" min="0" max="100" step="any" value={rate} onChange={e=>update(e.target.value)}/></label>}
 {mode===1&&<label>{te?'నెలలు':'Term in months (1–600)'}<input type="number" min="1" max="600" value={months} onChange={e=>term(e.target.value)}/></label>}
 {mode===0&&<label><input type="checkbox" checked={inc} onChange={e=>include(e.target.checked)}/>{te?'మొత్తంలో జీఎస్‌టీ ఉంది':'Amount includes GST'}</label>}
 <p>{(te?['వర్తించే రేటు నమోదు చేయండి. సెస్ కలపలేదు.','స్థిర వడ్డీ, తగ్గే బకాయి ఆధారంగా అంచనా. ఇతర రుసుములు లేవు.','AY 2026–27 కొత్త విధానం. భారత నివాసితుల సాధారణ ఆదాయం ₹50 లక్షల వరకు మాత్రమే. ప్రత్యేక రేటు ఆదాయం చేర్చవద్దు.']:['Enter the applicable rate. Single-rate illustration, excluding cess.','Fixed rate, monthly reducing balance. Excludes fees and prepayments.','AY 2026–27 · New regime, resident individuals only. Enter taxable income after deductions, up to ₹50 lakh. Excludes special-rate income. Includes rebate, marginal relief and 4% cess where applicable.'])[mode]}</p></div>
 <div className="answer" aria-live="polite" key={mode}>{valid?labels[mode].map((label,i)=><div key={label}>{label}<strong>{money.format(result[i])}</strong></div>):<p>{te?'చెల్లుబాటు అయ్యే వివరాలు నమోదు చేయండి.':'Check the amount, term and rate. Rates must be between 0 and 100%.'}</p>}
 {mode===2&&<a href={taxLink} target="_blank" rel="noreferrer">Income Tax Department <ArrowUpRight/></a>}</div></div>
 <Calendar te={te}/></section></div>
}
function Calendar({te}){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'})
 const [year,month]=today.split('-').map(Number)
 const [offset,step]=useState(0)
 const day=new Date(year,month-1+offset,1)
 const fmt=d=>d.toLocaleString(te?'te-IN':'en-IN',{month:'long',year:'numeric'})
 return <div className="calendar"><div className="row"><h3><CalendarDays/> {te?'నెలవారీ జీఎస్‌టీ క్యాలెండర్':'Monthly GST calendar'}</h3><select aria-label="Filing month" value={offset} onChange={e=>step(+e.target.value)}>{Array.from({length:12},(_,i)=><option value={i} key={i}>{fmt(new Date(year,month-1+i,1))}</option>)}</select></div>
 <div className="dates">{[11,20].map((n,i)=><div key={n}><b>{n}</b><span>{i?'GSTR-3B':'GSTR-1'} · {fmt(new Date(day.getFullYear(),day.getMonth()-1,1))}<br/>{te?'సాధారణ గడువు':'Standard filing date'} {offset===0&&n<Number(today.slice(-2))?' · '+(te?'గడిచింది':'Passed'):''}</span></div>)}</div>
 <p>{te?'నెలవారీ ఫైలింగ్‌కు మాత్రమే. గడువు మారవచ్చు. పోర్టల్‌లో నిర్ధారించుకోండి.':'For monthly filers only. These are standard dates, not live reminders. Check extensions on the '}<a className="line" href="https://www.gst.gov.in/">GST portal</a> · <a className="line" href={gstLink}>GST guide</a></p></div>
}
export function Booking({services,item,te=false}){
 const [draft,compose]=useState('')
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'})
 function prepare(e){
 e.preventDefault()
 const f=new FormData(e.currentTarget)
 compose('mailto:ca.pbskm@gmail.com?subject='+encodeURIComponent('Meeting request — '+f.get('topic'))+'&body='+encodeURIComponent('Hello, I would like to discuss '+f.get('topic')+'.\nPreferred date: '+f.get('date')+' · '+f.get('time')+' IST\nName: '+f.get('name')+'\nReply to: '+f.get('email')+'\nLanguage: '+(te?'Telugu':'English')))
 }
 return <form onSubmit={prepare} onChange={()=>compose('')}>
 <label>{te?'పేరు':'Name'}<input required pattern=".*\S.*" maxLength="70" name="name" autoComplete="name"/></label>
 <label>{te?'ఇమెయిల్':'Email'}<input required maxLength="120" type="email" name="email" autoComplete="email"/></label>
 <label>{te?'సేవ':'Service'}<select name="topic" defaultValue={item?.[1]}><option>General enquiry</option>{services.map(s=><option key={s[1]}>{s[1]}</option>)}</select></label>
 <label>{te?'తేదీ':'Preferred date'}<input required type="date" name="date" min={today}/></label>
 <label>{te?'సమయం':'Time (IST)'}<select name="time"><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
 <p>{te?'ఇమెయిల్ పంపిన తర్వాత కార్యాలయం సమయాన్ని నిర్ధారిస్తుంది.':'Send the draft from your email app. The office will confirm availability.'}</p>
 {draft?<a className="btn" href={draft}>{te?'ఇమెయిల్ తెరవండి':'Open email draft'} <ArrowUpRight/></a>:<button className="btn">{te?'అభ్యర్థన సిద్ధం చేయండి':'Prepare request'} <ArrowRight/></button>}</form>
}
const guides=[
 ['Tax planning','When income comes from several sources','List each employer, bank and rental property separately. For each one, pair the income record with any tax deducted. Mark missing entries before meeting your accountant.','A change of job is a good reason to review both sets of salary statements together.'],
 ['GST','A month-end routine for invoices','Group invoices by month and keep credit notes with the sales they adjust. Compare the sales register with your invoicing system before filing.','Flag mismatches in dates, invoice numbers or amounts for review. Keep the original records intact.'],
 ['Business finance','Profit and cash can tell different stories','A sale on credit can add to revenue before the customer pays. Compare unpaid invoices with payments due to suppliers over the next month.','Build a simple weekly forecast using opening cash, expected receipts and scheduled payments. Compare your forecast with the bank balance each week.']
]
export function Library(){
 const [active,read]=useState(0)
 return <section className="wrap library" id="Guides"><div className="eyebrow">Knowledge centre</div><h2>From the accountant’s desk</h2><div className="split"><div>{guides.map(([topic,title],i)=><button key={topic} aria-pressed={active===i} onClick={()=>read(i)}><small>{topic}</small>{title}</button>)}</div><article key={active}><h3>{guides[active][1]}</h3><p>{guides[active][2]}</p><p>{guides[active][3]}</p></article></div></section>
}
export function Process({show}){
 const sectors=[['Startups','Compare formation options and map your first year’s expenses.',6],['Healthcare','Reconcile patient collections, vendor bills and equipment purchases.',3],['Retail','Match sales, returns and payment settlements to the books.',2],['Real estate','Organise project costs, receipts and property records.',5],['Manufacturing','Review inventory movements, supplier invoices and production costs.',1]]
 const [current,choose]=useState(0)
 return <section className="wrap process"><div className="eyebrow">How we work</div><h2>From first call to follow-up</h2><div className="steps">{[['Talk','Share your question and any dates that matter.'],['Plan','Agree on scope, fees and records to gather.'],['Review','Discuss the figures and resolve missing details.'],['Complete','Review the work together and plan the next step.']].map(([a,b],i)=><div key={a}><small>0{i+1}</small><h3>{a}</h3><p>{b}</p></div>)}</div>
 <h3>Accounting by industry</h3><div className="switches">{sectors.map(([s],i)=><button key={s} aria-pressed={current===i} onClick={()=>choose(i)}>{s}</button>)}</div><div className="sector" key={current}><p>{sectors[current][1]}</p><button className="line" onClick={()=>show(sectors[current][2])}>Explore service <ArrowRight/></button></div></section>
}
export function DownloadList({title,items}){
 return <a className="download" download={title+'.txt'} href={'data:text/plain;charset=utf-8,'+encodeURIComponent('Sri Krishna & Associates\n'+title+'\n\n'+items.map(s=>'[ ] '+s).join('\n')+'\n\nConfirm applicable records with our office.\n+91 99596 29744')}>{title}<Download/></a>
}
