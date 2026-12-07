import { useScrollFlow } from './useScrollFlow.js';
import { EscrowExample, WhyEscrow, QuestionsAndFees, ContactDetails, TeamProfile } from './ReviewSections.jsx';
import { FAQChat } from './FAQChat.jsx';
import { useState, useRef, useEffect } from 'react';
import { ArrowRight, List, X, Phone, CheckCircle } from '@phosphor-icons/react';
const services = [
 { title:'Construction & Trade Services', benefit:'Give clients and contractors a shared plan for milestone payments.', detail:'Link project payments to defined milestones, with clear release triggers and written instructions.', example:'A staged payment tied to sign-off on an agreed phase of work.', prepare:['Project and party details','Payment milestones and release authority','Completion and dispute conditions'] },
 { title:'Legal & Corporate', benefit:'Give parties clear instructions for exchanging funds, documents or intellectual property.', detail:'Structure commercial transactions, settlements and non-cash transactions around agreed conditions for releasing funds or handing over documents and intellectual property.', example:'Holding signed documents pending the closing conditions of an agreement.', prepare:['Transaction and party details','Assets or documents involved','Agreed conditions and instructions'] },
 { title:'Capital Raising', benefit:'Give contributors and organisers a clear plan if the funding target is or is not met.', detail:'Set out the fundraising target, deadline, release conditions and treatment of funds if the target is not met.', example:'Release linked to an agreed fundraising target and deadline.', prepare:['Fundraising target and deadline','Release and refund conditions','Authority to approve instructions'] },
 { title:'Immigration & Investments', benefit:'Clarify when conditional payments are due and what happens if requirements change.', detail:'Discuss escrow for suitable immigration or investment-related payments, subject to the transaction and relevant requirements.', example:'Funds released once the agreed transaction requirements are met.', prepare:['Purpose and parties involved','Relevant transaction requirements','Release conditions and timing'] },
 { title:'Software Escrow', benefit:'Protect access to business-critical software if an agreed release event occurs.', detail:'Noble Escrow acts as an independent stakeholder for deposited source code or other agreed software intellectual property. The agreement defines when the beneficiary may access it.', example:'Access to deposited source code if the supplier ceases supporting the software and the agreement permits release.', prepare:['Software and parties involved','Deposit contents and update schedule','Agreed release triggers'] },
 { title:'High Capital Value Trades', benefit:'Give buyers and sellers a clear process for verifying funds, inspection and handover.', detail:'Agree payment and handover conditions for high-value trades such as aircraft, boats, capital equipment and vehicles.', example:'Payment for a vessel tied to agreed inspection and transfer conditions.', prepare:['Asset and transaction value','Inspection and transfer requirements','Payment and release instructions'] }
];
const trust = [
['Funds & release','An agreement defines the conditions.','Escrow holds funds pending the conditions agreed by the parties. The agreement should set out who may instruct release, the agreed release triggers and what happens if instructions are disputed.'],
['Identity checks','Know the parties before proceeding.','Know Your Customer (KYC) and anti-money laundering (AML) checks form part of onboarding. The documents required depend on the parties and the transaction. Sensitive identity and banking details belong in an approved onboarding process, not an initial enquiry.'],
['Help & disputes','Understand the next step.','If a disagreement arises, refer to the release and dispute provisions of your agreement. Noble Escrow acts as an independent stakeholder and follows the release and dispute instructions in the agreement. Contact the team to discuss the process.']];

function Brand(){return <a className="brand" href="#top" aria-label="Noble Escrow home"><span className="brand-mark"><img src={`${import.meta.env.BASE_URL}assets/source-logo.avif`} alt="" /></span><span>NOBLE ESCROW</span></a>}
function Dialog({children,onClose,title}){const ref=useRef(null);useEffect(()=>{const el=ref.current;el.showModal();return()=>el.close()},[]);return <dialog ref={ref} onCancel={onClose} onClick={e=>{if(e.target===ref.current)onClose()}} aria-labelledby="dialog-title"><button className="close" onClick={onClose} aria-label="Close dialog"><X size={24}/></button><div className="dialog-content"><h2 id="dialog-title">{title}</h2>{children}</div></dialog>}
const stages = [
 ['Agree','Set out the transaction terms, release conditions and authority to give instructions.'],
 ['Deposit','Complete the agreed onboarding checks and confirm the funds are deposited.'],
 ['Confirm','Confirm that the agreed release trigger or milestone has been met.'],
 ['Release','Release funds according to the conditions and instructions in the agreement.']
];
const asset = name => `${import.meta.env.BASE_URL}assets/${name}`;
const policies = [
 ['Privacy Policy','privacy-policy'],
 ['Terms & Conditions','terms-and-conditions'],
 ['Terms of Use','terms-of-use']
];
export function App() {
 const motionRoot=useRef(null);
 const [menu,setMenu]=useState(false), [detail,setDetail]=useState(null), [enquiry,setEnquiry]=useState(false), [selected,setSelected]=useState('Not sure yet'), [sent,setSent]=useState(false);
 const {stage,enabled,goToStage}=useScrollFlow(motionRoot,!!detail||enquiry);
 const openEnquiry=(service='Not sure yet')=>{setSelected(service);setSent(false);setDetail(null);setMenu(false);setEnquiry(true)};
 const openDetail=kind=>{setMenu(false);setDetail({kind})};
 useEffect(()=>{if(!menu)return;const key=e=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[menu]);
 const nav=[['Services','#solutions'],['How it works','#process'],['Security & compliance','#trust'],['Team','#team'],['FAQs','#faqs'],['Contact','#enquire']];
 return <>
  <a className="skip" href="#main">Skip to content</a><div id="top" aria-hidden="true"/>
  <header><div className="header-inner"><Brand/><a className="header-phone" href="tel:0800372769">0800 372 769</a>
   <nav id="mobile-links" aria-label="Main navigation" className={menu?'open':''}>
    {nav.map(([name,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{name}</a>)}
    <button className="button" onClick={()=>openEnquiry()}>Discuss a transaction</button>
   </nav>
   <button className="menu-toggle" aria-expanded={menu} aria-controls="mobile-links" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(!menu)}>{menu?<X size={28}/>:<List size={28}/>}</button>
  </div></header>
  <main id="main" ref={motionRoot} className={enabled?"scroll-flow-enabled":"scroll-flow-static"}>
   <div className="hero-flow"><section className="hero" aria-labelledby="hero-title">
    <img className="hero-photo" src={asset('corporate-hero.webp')} alt="" fetchPriority="high"/>
    <div className="hero-copy"><p className="eyebrow">Independent escrow · New Zealand</p>
     <h1 id="hero-title">Simple, Seamless<br/> &amp; Confidential</h1>
     <p className="hero-description">Noble Escrow acts as an independent stakeholder. Agree when funds or assets can be released to protect both parties and reduce the risk of loss or non-performance.</p>
     <div className="hero-actions"><button className="button" onClick={()=>openEnquiry()}>Discuss an escrow transaction</button><a className="text-link" href="#process">How escrow works <ArrowRight size={22}/></a></div>
    </div><span className="image-caption">Illustrative corporate image</span>
   </section></div>
   <div className="assurance wrap"><span>Independent by design.</span><span className="assurance-line" aria-hidden="true"/><span>Clear agreements. Defined conditions. A considered approach.</span></div>
   <EscrowExample onEnquiry={()=>openEnquiry()}/>
   <section className="process-flow" id="process" aria-labelledby="process-title"><div className="process wrap">
    <div className="process-copy"><p className="eyebrow">How escrow works</p><h2 id="process-title">A clear path from<br/>agreement to payment.</h2><p>Agree the obligations and release triggers. Noble Escrow acts as the independent stakeholder and releases funds according to the agreement.</p><button className="text-link" onClick={()=>openDetail('process')}>Explore the process <ArrowRight size={22}/></button>
    </div>
    <div className="journey-visual"><figure className="process-art"><img src={asset('escrow-process.webp')} alt="Illustrative escrow process: agree, deposit, confirm and release, guided by an escrow agreement." loading="lazy"/><figcaption>Illustrative process</figcaption></figure>
     <div className="journey-story"><p className="journey-hint">{enabled?'Scroll to follow the journey':'The escrow journey'}<span>0{stage+1} / 04</span></p>
      <div className="journey-track" role="group" aria-label="Escrow journey stages">{stages.map(([title],i)=><button key={title} className={stage===i?'active':''} aria-pressed={stage===i} onClick={()=>goToStage(i)}><span>0{i+1}</span>{title}</button>)}</div>
      {enabled?<div key={stage} className="journey-caption"><h3>{stages[stage][0]}</h3><p>{stages[stage][1]}</p></div>:<ol className="journey-static-stages">{stages.map(([title,text])=><li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>}
     </div>
    </div>
   </div></section>
   <section className="solutions" id="solutions"><img className="section-photo" src={asset('solutions-landscape.webp')} alt="" loading="lazy"/><div className="wrap solutions-inner"><p className="eyebrow">Our solutions</p><h2>Built for the moments<br/>that matter.</h2><p className="solutions-description">Escrow arrangements tailored to your transaction.</p><div className="service-grid">{services.map(({title,benefit},i)=><button key={title} className="service" onClick={()=>setDetail({kind:'service',index:i})}><span><strong>{title}</strong><span>{benefit}</span><small>Explore this solution <ArrowRight size={16}/></small></span><ArrowRight size={25}/></button>)}</div></div></section>
   <TeamProfile image={asset('team-meeting.webp')} onEnquiry={()=>openEnquiry()}/>
   <WhyEscrow onTrust={()=>openDetail('trust-overview')}/>
   <section className="clarity" id="trust"><img className="section-photo" src={asset('clarity-landscape.webp')} alt="" loading="lazy"/><div id="contact" className="wrap clarity-inner"><span className="gold-rule"/><h2>Clarity provides Certainty</h2><p>Understand how funds are handled, who can authorise release<br className="desktop-break"/> and what happens next.</p><div className="clarity-actions"><button className="button" onClick={()=>openEnquiry()}>Talk to the team</button><button className="text-link" onClick={()=>openDetail('trust-overview')}>Trust & security <ArrowRight size={22}/></button></div></div></section>
   <QuestionsAndFees onEnquiry={()=>openEnquiry()}/>
   <ContactDetails onEnquiry={()=>openEnquiry()}/>
  </main>
  <footer className="wrap">
   <Brand/>
   <div className="footer-links" role="navigation" aria-label="Footer navigation">
    {policies.map(([label,slug])=><a key={slug} href={`${import.meta.env.BASE_URL}policies/${slug}.pdf`}>{label}</a>)}
    <a href="#faqs">FAQs</a><a href="#enquire">Contact</a>
   </div>
   <a className="footer-phone" href="tel:0800372769"><Phone size={22}/><span>0800 ESCROW <small>0800 372 769</small></span></a>
  </footer>
  <FAQChat onEnquiry={()=>openEnquiry()}/>
  {detail&&<Dialog title={detail.kind==='service'?services[detail.index].title:detail.kind==='trust'?trust[detail.index][0]:({process:'How escrow works','trust-overview':'Trust, security & regulatory information'})[detail.kind]} onClose={()=>setDetail(null)}>
   {detail.kind==='service'?<><p><strong>{services[detail.index].benefit}</strong></p><p>{services[detail.index].detail}</p><p className="service-example">Example: {services[detail.index].example}</p><h3>Useful details for your discussion</h3><ul>{services[detail.index].prepare.map(x=><li key={x}>{x}</li>)}</ul><button className="button" onClick={()=>openEnquiry(services[detail.index].title)}>Discuss this solution <ArrowRight size={20}/></button></>
   :detail.kind==='process'?<><p>Your agreement defines the details. This overview illustrates the usual sequence.</p><ol className="stage-list">{stages.map(([title,text])=><li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol><button className="button" onClick={()=>openEnquiry()}>Discuss your transaction</button></>
   :detail.kind==='trust'?<><p className="eyebrow">{trust[detail.index][1]}</p><p>{trust[detail.index][2]}</p><button className="button" onClick={()=>openEnquiry()}>Ask the team</button></>
   :<><p>Noble Escrow acts as an independent stakeholder. The escrow agreement sets out how funds or assets are held and who may authorise release.</p><div className="link-list">{trust.map((s,i)=><button key={s[0]} onClick={()=>setDetail({kind:'trust',index:i})}>{s[0]}<ArrowRight size={22}/></button>)}</div><p className="small">Check <a href="https://fsp-register.companiesoffice.govt.nz/help-centre/getting-started-on-the-register/searching/">the Financial Service Providers Register</a> for Noble Escrow Limited’s current registration and listed services (FSP1007612).</p></>}
  </Dialog>}
  {enquiry&&<Dialog title={sent?'Enquiry preview complete':'Discuss your transaction'} onClose={()=>setEnquiry(false)}>{sent?<div className="success" role="status"><CheckCircle size={44} color="#9d783f"/><p>Your enquiry preview is complete.</p><p>No information was sent or stored. To discuss your transaction, call 0800 372 769 or email manager@nobleescrow.co.nz.</p><button className="button" onClick={()=>setEnquiry(false)}>Return to the website</button><button className="text-link" onClick={()=>setSent(false)}>Try another enquiry</button></div>:<><p>Tell us a little about your transaction.</p><p className="form-note">Use sample details in this enquiry preview. Entries stay in this tab and are discarded when the form closes.</p><form onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={150}/></label><label>Phone number <span className="optional">Optional</span><input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label><label>Transaction type<select value={selected} onChange={e=>setSelected(e.target.value)}>{['Not sure yet',...services.map(service=>service.title)].map(s=><option key={s}>{s}</option>)}</select></label><label>Approximate transaction value<select name="valueRange" defaultValue=""><option value="" disabled>Select a range in NZD</option>{['Not sure yet','Under $50,000','$50,000–$250,000','$250,000–$1 million','Over $1 million'].map(x=><option key={x}>{x}</option>)}</select></label><label>When are you hoping to proceed?<select name="timing" defaultValue="Not sure yet">{['Not sure yet','As soon as practicable','Within a month','Within three months','Later / exploring options'].map(x=><option key={x}>{x}</option>)}</select></label><label>A little about your transaction<textarea name="message" rows={4} required maxLength={2000}/></label><p className="small">Please do not include bank account numbers or identity documents.</p><button className="button" type="submit">Preview enquiry <ArrowRight size={20}/></button></form></>}</Dialog>}
 </>;
}
