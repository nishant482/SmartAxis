import { PageHero } from '../components/UI'
import policy from '../data/smartaxis-privacy.json'
import { developerUrl } from '../data/portfolio'

function PolicyText({text}) {
 const parts=text.split(/(https:\/\/[^\s]+|ayush501garg@gmail\.com)/g)
 return parts.map((part,index)=>part.startsWith('https://')?<a key={index} href={part} rel="noopener noreferrer" target="_blank">{part}</a>:part==='ayush501garg@gmail.com'?<a key={index} href={'mailto:'+part}>{part}</a>:part)
}

export default function Privacy() {
 return <><PageHero number="INFORMATION" eyebrow="SmartAxis" title="SmartAxis Privacy Policy"/><article className="container legal-copy smartaxis-privacy"><p><strong><a href={developerUrl} target="_blank" rel="noopener noreferrer">SmartAxis</a></strong></p><p>Effective Date: {policy.effective}<br/>Last Updated: {policy.updated}</p>{policy.sections.map((section,index)=><section key={section.title} aria-labelledby={'privacy-section-'+index}><h2 id={'privacy-section-'+index}>{section.title}</h2>{section.blocks.map((block,blockIndex)=>block.type==='heading'?<h3 key={blockIndex}>{block.text}</h3>:block.type==='list'?<ul key={blockIndex}>{block.items.map(item=><li key={item}>{item}</li>)}</ul>:<p key={blockIndex} style={{whiteSpace:'pre-line'}}><PolicyText text={block.text}/></p>)}</section>)}</article></>
}
