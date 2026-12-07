import { useState } from 'react';
import { ArrowRight, Plus, Minus } from '@phosphor-icons/react';
import { faqEntries } from './faq-data.mjs';

const examples = {
 business: { label:'A business project', title:'A milestone payment, with the conditions agreed first.', steps:[['Agree','The parties document a project milestone, the release triggers and who may authorise release.'],['Hold','Funds are received and the agreed checks are completed before the holding arrangement proceeds.'],['Release','Noble Escrow confirms the milestone or other agreed release trigger before releasing payment under the agreement.']] },
 personal: { label:'A personal purchase', title:'A conditional purchase, with a clear payment process.', steps:[['Agree','Buyer and seller agree the item, inspection conditions, timing and release instructions.'],['Hold','Subject to suitability and onboarding, funds are held pending the conditions in the agreement.'],['Release','Funds are released under the agreed instructions. A disagreement may delay release pending agreement or a binding direction.']] }
};
export function EscrowExample({onEnquiry}) {
 const [kind,setKind]=useState('business'); const example=examples[kind];
 return <section className="example-section wrap" id="escrow-explained" aria-labelledby="example-title"><div className="section-intro"><p className="eyebrow">Escrow in everyday terms</p><h2 id="example-title">Know what happens<br/>before money changes hands.</h2><p>An independent stakeholder holds the funds or assets between agreement and settlement.</p></div><div className="example-panel"><div className="example-switch" role="group" aria-label="Choose an illustrative transaction">{Object.entries(examples).map(([key,item])=><button key={key} aria-pressed={kind===key} onClick={()=>setKind(key)}>{item.label}</button>)}</div><h3>{example.title}</h3><ol className="example-steps">{example.steps.map(([title,text])=><li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ol><p className="small">Illustrative examples, not an offer or guarantee. Suitability and the signed escrow agreement determine the actual process.</p><button className="text-link" onClick={onEnquiry}>Discuss your transaction <ArrowRight size={20}/></button></div></section>
}
export function WhyEscrow({onTrust}) {
 return <section className="why-section wrap" aria-labelledby="why-title"><div><p className="eyebrow">Why use an independent process</p><h2 id="why-title">Clear obligations.<br/>Greater certainty.</h2><button className="text-link" onClick={onTrust}>Security & compliance <ArrowRight size={20}/></button></div><div className="why-points">{[['An independent stakeholder','Noble Escrow follows the escrow agreement so both parties know who holds the funds or assets, and who can authorise release.'],['Defined obligations and release triggers','Agree who does what, how performance is confirmed and when funds or assets can be released.'],['Protection for both parties','Agree the terms up front to reduce the risk of loss, non-payment or non-performance.']].map(([title,text])=><div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></section>
}
const publicFAQIds=['eligible','escrow','benefits','security','fees','fee-payer','release','timing','dispute','identity','regulation','software','high-value'];
export function QuestionsAndFees({onEnquiry}) {
 return <section className="questions-section wrap" id="faqs" aria-labelledby="questions-title"><div className="section-intro"><p className="eyebrow">Before you begin</p><h2 id="questions-title">Clear answers.<br/>A considered next step.</h2><div className="quote-note"><h3>What will it cost?</h3><p>Share your estimated transaction value, timing and proposed milestones. The team can prepare a free quote that sets out fees and applicable GST.</p><button className="text-link" onClick={onEnquiry}>Request a quote <ArrowRight size={20}/></button></div></div><div className="faq-list">{publicFAQIds.map(id=>faqEntries.find(f=>f.id===id)).filter(Boolean).map(f=><details key={f.id}><summary>{f.question}<Plus className="plus" size={20}/><Minus className="minus" size={20}/></summary><p>{f.answer}</p></details>)}</div></section>
}
export function ContactDetails({onEnquiry}) {
 return <section className="contact-section wrap" id="enquire" aria-labelledby="contact-title"><div><p className="eyebrow">Start a conversation</p><h2 id="contact-title">How can we help you?</h2><p>A short description, approximate value and intended timing help frame the initial discussion.</p><button className="button" onClick={onEnquiry}>Discuss an escrow transaction <ArrowRight size={20}/></button></div><div className="contact-next"><h3>What happens next?</h3><ol><li>Describe the transaction and your proposed conditions.</li><li>Discuss suitability, scope and fees with the team.</li><li>Complete applicable KYC and AML checks.</li><li>Agree the instructions and release triggers before funds or assets are received.</li></ol><a href="tel:0800372769">0800 ESCROW <span>0800 372 769</span></a><a href="mailto:manager@nobleescrow.co.nz">manager@nobleescrow.co.nz</a></div></section>
}

export function TeamProfile({image,onEnquiry}) {
 return <section className="team-section wrap" id="team" aria-labelledby="team-title">
  <div>
   <p className="eyebrow">Team profile</p>
   <h2 id="team-title">Talk through the details with our team.</h2>
   <p>Tell us what you’re arranging. We can discuss whether escrow is suitable, who needs to be involved and which release conditions to agree before you proceed.</p>
   <button className="text-link" onClick={onEnquiry}>Talk to the team <ArrowRight size={20}/></button>
  </div>
  <figure>
   <img src={image} alt="Three colleagues discussing a transaction at a meeting table" width="1100" height="733" loading="lazy"/>
   <figcaption>Illustrative team image</figcaption>
  </figure>
 </section>
}
